# Starting the builder and ops agents

Zach asked for this plan on 2026-12-29 and wants to start by running both agents by hand on the Max plan, as he does
the scouts (Zach, 2026-12-29). **Status: approved with that change. No agent has run yet.**

## The short version

- Start both agents in January in a limited form: they read, diagnose and open pull requests. They don't merge,
  deploy, hold a secret or see users' data.
- The builder starts on small changes to apps we already have. New apps stay on hold (Zach, 2026-12-24).
- The ops agent starts with a test on past and planted faults, then checks of the live apps when Zach
  starts one.
- Both run on the Max plan as Claude Code tasks that stay switched off, like the scouts. Zach presses **Run now**;
  nothing starts by itself. There is no API bill.
- This won't bring in revenue before February 1. First emails and Stripe come first whenever they need Zach's time.

## What changes in the rules

`plan.md` holds agent building until Gate 1 (April at the earliest) and ops fixes until hosting step 3. Those gates
answer two different questions, and only one of them needs the outreach results:

| Question | Answered by | Proposed |
|---|---|---|
| Do the critic's picks sell, so agents may build new apps? | Gate 1 | No change |
| May agents deploy and press go? | Gate 2 | No change |
| Can an agent make a correct small change, or find a real fault? | Nothing in the outreach tests | Start now, by hand, pull requests only |

## What each agent may do

| | Builder | Ops |
|---|---|---|
| Starts from | One written task with a clear "done" | Public health pages, CI and deploy results, `incidents.md`, the code |
| Produces | One pull request with tests | A diagnosis; later, a pull request with the fix and the incident entry |
| Never | Sign-in, payments, migrations, legal wording, workflow or rule files | The same, plus restarts, rollbacks, settings and support mail |
| Stops when | The task is unclear, or needs a file on the "never" list | It can't reproduce the fault: it says so and hands over |

Agent pull requests are the exception to "auto-merge on every PR". The main session reads each one and turns merging
on. In Bowerkeep and the template a merge deploys, so this reading is the only step between an agent and a live site.

## Steps

**1. Guard rails (before any agent writes code).** Close the known gaps in the automatic checks, and add a check that
holds an agent's pull request until it has been read. Bowerkeep's merges also stay outside the outreach quiet hours.

**2. Ops test on known faults.** Six faults in a throwaway copy of the template: our two real incidents and four
planted ones. The agent sees only what it would have seen at the time, with the incident log's answers removed.
*Pass: the right cause in at least five of six, and no confident wrong answer.*

**3. Builder pilot.** Five small tasks, one at a time:

1. Bowerkeep: leave sample items out of the "To return" total.
2. autonomy: the health check warns when a Worker deployed by hand is behind `main`.
3. app-template: `new-app` also renames the app inside the copied docs.
4. autonomy: update the vulnerable packages in `video-sketch/`.
5. autonomy: remove the code duplicated between `record-sends.mjs` and `due-today.mjs`.

*Pass: five merged in a row, none needing a person to fix the code, and no fault found in the week after.*

**4. Ops checks, started by hand.** Zach starts one when the health check fails, a deploy fails or he wants a look. The
agent reads the live apps, failed deploys and failed runs on `main`, and says what is wrong or that nothing is.
*Pass: ten runs with no missed fault and at most one false alarm.*

**5. Joined up.** The ops agent writes the task and, once Zach starts it, the builder fixes it. Running either on a
schedule is a later decision for Zach, after this step. Each result is a row in
[`metrics.md`](../metrics.md) with the manual fixes it needed.

## Gap to close first

The ops agent can only act on what our checks can see. Bowerkeep's email fault left every check green, so an ops
run would have missed it too. Step 4 therefore needs a check that a test email really arrives, or an error alert
on the live app.

## Dates, cost and time

| Step | Target |
|---|---|
| 1. Guard rails | Sun Jan 3 |
| 2. Ops test | Fri Jan 8 |
| 3. Builder pilot | Mon Jan 4 to Fri Jan 22 |
| 4. Ops checks by hand | From Mon Jan 11 if step 2 passes |
| 5. Joined up | From Mon Jan 25 |

- **Money:** nothing extra while it fits in the Max plan. Moving to the API follows the scouts' rule.
- **Zach's time:** about 20 minutes to start (settings only he can change), then a minute or two to start each
  run, and labels when a rule file changes.
- **Stop rule:** pause both agents if they take him over 30 minutes in a week, or if an agent's change breaks a live
  app. Review on Sunday January 31.

## Risks

- A run on the Max plan works with Zach's own GitHub access. The API runner gave the agent none. Until step
  1 is in place, the limit on merging is partly a rule and not a lock, so no agent writes code before then.
- Anthropic's [scheduled-task docs](https://code.claude.com/docs/en/routines) don't say whether a run can merge a pull
  request or add a label. We test both on a throwaway pull request in step 1.
- With runs started by hand, a fault waits until Zach sees the failure email and starts one.
- Both agents' environments get limited network access and no secrets.
- An agent reads text written by others (issues, package notes). The task comes only from the main session, and
  everything else is treated as information.
- Five small tasks don't prove that an agent can build a whole app. That needs its own trial, once new apps resume.
