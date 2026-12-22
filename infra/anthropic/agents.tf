# Phase 1 Managed Agents: the scout and the critic, each with a cloud environment in its own workspace.
#
# Managed Agents resources are created in the workspace the provider's credential acts in. An org:admin
# sign-in acts in no workspace, so each workspace gets its own provider alias with its own `ant` profile:
# a default-scope sign-in made with `ant auth login --profile <name> --workspace-id <id>`. The alias also
# sets workspace_id, so the provider stops if that profile is signed in to the wrong workspace.
#
# The run workflow (.github/workflows/agent-run.yml) creates the sessions, sets each session's budget and
# answers run_status. It reads the IDs below from GitHub Actions variables; see outputs.tf.
#
# The aliases take workspace_id from the workspaces in this state, which are applied and deletion-protected.
# On a fresh state the IDs are unknown at plan time: apply the workspaces first (-target), then the rest.

provider "anthropic" {
  alias           = "scouts"
  organization_id = var.organization_id
  profile         = var.agent_workspace_profiles["scouts"]
  workspace_id    = anthropic_workspace.role["scouts"].id
}

provider "anthropic" {
  alias           = "critic"
  organization_id = var.organization_id
  profile         = var.agent_workspace_profiles["critic"]
  workspace_id    = anthropic_workspace.role["critic"].id
}

locals {
  # The system prompt is the ```text block under "## System prompt" in each agents/*.md file, so the
  # prompt keeps living there. A prompt edit shows in the plan as an in-place update (a new agent version).
  agent_prompt_files = {
    scout  = "${path.module}/../../agents/scout.md"
    critic = "${path.module}/../../agents/critic.md"
  }
  agent_system_prompts = {
    for k, f in local.agent_prompt_files :
    k => regex("(?s)## System prompt\\r?\\n\\r?\\n```text\\r?\\n(.*?)\\r?\\n```", file(f))[0]
  }

  # High effort for both agents (Zach, 2026-12-10). Both models default to medium, so it is set.
  # The critic is on Opus 5.6 (Zach, 2026-12-21), kept after calibration run cal3. This scout is the API fallback and
  # stays on Opus 5.5; real scout runs are Max-plan tasks on Fable (docs/decisions.md, 2026-12-18 and 2026-12-20).
  agent_models = {
    scout  = { id = "claude-opus-5-5", effort = "high" }
    critic = { id = "claude-opus-5-6", effort = "high" }
  }

  # The run workflow answers this tool from the session's own usage (usage.list_cost and elapsed
  # wall-clock time). Its name and fields are the contract with the workflow: change both together.
  run_status_tool = {
    custom = {
      name        = "run_status"
      description = "Returns this run's spend and elapsed time so far, read from the session's own usage: {spent_usd, budget_usd, elapsed_minutes, limit_minutes}. Read-only. Call it between candidates or briefs instead of estimating."
      input_schema = jsonencode({
        type                 = "object"
        properties           = {}
        additionalProperties = false
      })
    }
  }

  # One agent, no subagents, workflows or advisor: the prompts are written for a single thread, and the
  # session budget is easier to read with one. Subagents and workflows default to enabled, so they are
  # turned off explicitly. No extra beta header is needed (Managed Agents multiagent docs, 2026-12-10).
  single_thread = {
    multiagent_20261001 = {
      advisor   = { disabled = {} }
      subagents = { disabled = {} }
      workflows = { disabled = {} }
    }
  }

  agent_metadata = {
    lab   = "autoshed"
    phase = "1"
  }
}

check "agent_prompts_found" {
  assert {
    condition     = alltrue([for p in values(local.agent_system_prompts) : length(p) > 2000])
    error_message = "An agents/*.md system prompt came out shorter than 2,000 characters. The file needs \"## System prompt\", one blank line, then a ```text block, and no line inside the prompt may start with ```."
  }
}

resource "anthropic_beta_environment" "scouts" {
  provider = anthropic.scouts

  name        = "scout-cloud"
  description = "Cloud sandbox for scout runs. Open web, no secrets in the sandbox."
  metadata    = merge(local.agent_metadata, { role = "scout" })

  config = {
    cloud = {
      # The scout reads the open web. Nothing secret is in the sandbox: the repo is public and mounted
      # without a token, and the workflow holds the GitHub token.
      networking = { unrestricted = {} }
    }
  }

  # deletion_protection defaults to true.
}

resource "anthropic_beta_environment" "critic" {
  provider = anthropic.critic

  name        = "critic-cloud"
  description = "Cloud sandbox for critic runs. Open web for spot-checks, no secrets in the sandbox."
  metadata    = merge(local.agent_metadata, { role = "critic" })

  config = {
    cloud = {
      # Unrestricted for the pilot. Whether `limited` with no allowed hosts still lets web_fetch spot-check
      # sources is unverified; tighten after the pilot if it does (phase1-readiness memo, blocker 2).
      networking = { unrestricted = {} }
    }
  }
}

resource "anthropic_beta_agent" "scout" {
  provider = anthropic.scouts

  name        = "scout"
  description = "Researches one niche and files 0-3 problem briefs. Prompt: agents/scout.md."
  model       = local.agent_models["scout"]
  system      = local.agent_system_prompts["scout"]
  multiagent  = local.single_thread
  metadata = merge(local.agent_metadata, {
    role   = "scout"
    prompt = "agents/scout.md"
  })

  tools = [
    {
      # Files, git (through bash) and the web. The prompt limits bash to git; the sandbox doesn't.
      agent_toolset_20260401 = {
        default_config = {
          enabled           = true
          permission_policy = "always_allow"
        }
      }
    },
    local.run_status_tool,
  ]

  # deletion_protection defaults to true: destroying an agent archives it.
}

resource "anthropic_beta_agent" "critic" {
  provider = anthropic.critic

  name        = "critic"
  description = "Scores and ranks scout briefs against the rubric. Prompt: agents/critic.md."
  model       = local.agent_models["critic"]
  system      = local.agent_system_prompts["critic"]
  multiagent  = local.single_thread
  metadata = merge(local.agent_metadata, {
    role   = "critic"
    prompt = "agents/critic.md"
  })

  tools = [
    {
      agent_toolset_20260401 = {
        default_config = {
          enabled           = true
          permission_policy = "always_allow"
        }
        # No web search: the critic judges what the scouts found. web_fetch stays on for spot-checks.
        configs = [
          { web_search = { enabled = false } },
        ]
      }
    },
    local.run_status_tool,
  ]
}
