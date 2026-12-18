# Review guide

How `/code-review` judges a change in `gebs2180/autonomy`. This repo is **public**. Decided by Zach, 2026-12-17
([decisions](docs/decisions.md)).

## Always Important

- A secret lands in the repo: a key, token, `.env`/`.dev.vars` value, `terraform.tfvars`, `backend.hcl` or state.
- A prospect or contact list that names people (names, emails, phones) lands in the repo.
- Outreach can reach a real person outside the envelope: caps, stop rules, `OUTREACH_ENABLED`, `AGENT_RUNS_PAUSED`
  ([outreach-autonomy](docs/outreach-autonomy.md), [agents/README](agents/README.md)).
- A session or agent gains autonomy before its gate passes ([plan](docs/plan.md)), or can apply what is Zach's.
- A Terraform change that would destroy or replace live DNS or mail records (`infra/outreach-dns`).

## How to report

- A claim about behavior needs a file and line. No line, no finding.
- Flag the pattern, not one instance: list every place it occurs so all of them get fixed in one round.
- Skip lockfiles, generated files (`worker-configuration.d.ts`) and what CI already checks (markdown lint,
  Terraform `fmt`/`validate`, brief check, tests).
- Style, naming and wording are Nits. Report five at most; drop the rest.
