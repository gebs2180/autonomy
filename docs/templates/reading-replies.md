# Reading replies

How the replies to a demand test are read, so that "describes the problem as their own" means the same thing in
every test and nobody, model or person, reads hope into the evidence. Adopted by Zach on 2026-12-20 (`decisions.md`,
demand N1 and N3, from the [demand-side comparison](../research/2026-12-demand-side-comparison.md), section 2).

Every test plan carries a **Reading replies** section that fills in the parts marked *per plan* below, written and
merged **before the first send**. Rules added after a send don't count for that test. The prediction and the pass
mark are never changed by these rules: they decide only which replies count toward the pass mark's reply condition,
and what is reported beside it.

## What a plan fills in before the first send

1. **Beliefs** (*per plan*): two to four statements the test checks, one line each, written so a reply can support
   or contradict them. Beliefs are frozen like the prediction: never edited once a note is sent.
2. **Kinds of buyer** (*per plan*): three or four kinds, plus "other". Each contact's kind is recorded in the private
   send log **when the list is approved**, from their own website, before any reply exists, so it can't be chosen to
   fit an answer.
3. **What "their own" means for this test** (*per plan*): the problem as the prediction and pass mark word it.
4. **How a pass could be false** (*per plan*): three lines, each a way the pass mark could be met without real
   demand (friends, politeness, one outlet, one kind of buyer and the like), and what in the result would show it.

## Marking each reply

One row per person who replied, whatever the channel, with every message in their thread read together:

| Column | What goes in it |
|---|---|
| Contact | The send log's row id. Never a name in anything public |
| Channel | As in the send log: `direct-note`, `host`, `group` and so on |
| Kind of buyer | Copied from the send log, not judged from the reply |
| In the pass sample? | Yes if this contact counts toward the pass mark (the plan says which sample: the list, the first 30 and so on) |
| Belief | The belief the reply bears on. One row per belief if it bears on more than one |
| Mark | **supports**, **contradicts** or **neither** |
| Quote | The words that decide the mark, copied exactly from the reply, with no words added or changed |
| Their own? | Yes or no, by the definition below. Only a reply marked yes counts toward the pass mark's reply condition |
| Note | One line, only where the mark isn't obvious from the quote |

A reply with no words that decide anything is marked **neither** with an empty quote. A letter alone from the last
follow-up (A, B, C…) is recorded as that letter: it supports or contradicts as the plan says the letter does, but it
is never "their own", because it is our wording.

## "Describes the problem as their own"

A reply describes the problem as its writer's own only when **all three** hold:

1. **It is about them.** The writer, or their business, had the problem: "I", "we", "my clients", "last week".
2. **It is concrete.** It names something that happened or something they do: an instance, a habit, a workaround,
   a cost in time or money. A general opinion about the trade doesn't count.
3. **It is the problem the test is about,** in their words. Repeating the note's words back ("yes, tracking that is
   a pain") doesn't count. A different problem is recorded, but marked neither for this belief.

Politeness, thanks, "sounds useful", "send me the link", a question about price and interest in the tool are
**neither**: interest is counted where the plan counts it, not here.

Examples, all made up for a made-up test (a scheduling tool for mobile bike mechanics), not from any reply:

| Reply (made up) | Their own? | Why |
|---|---|---|
| "Twice in October I drove to a customer who'd already rebooked with someone else, because my texts and my calendar didn't match." | **Yes** | About them, a concrete instance, the test's problem |
| "I keep a paper diary in the van and copy it into my phone at night. It's an hour a week I'd love back." | **Yes** | About them, a habit and its cost |
| "Yes, scheduling is definitely a pain for mechanics like us!" | No | Agrees with our wording; nothing that happened |
| "Interesting idea, good luck. Happy to look at it when it's ready." | No | Politeness and interest |

A reply that says the problem doesn't bite them ("my calendar app handles it fine") **contradicts**, with its quote.

## Breadth

The result counts supporting and contradicting replies **by kind of buyer and by channel**, and says so plainly when
every supporting reply, or every reply marked "their own", comes from one kind, one channel or one outlet (a podcast,
a group, a coach they all name). Breadth is reported beside the pass mark; it doesn't change it. Zach weighs it when
he decides.

## Two blind readers

Two readers fill the sheet independently. Each sees only the replies (with the send log's contact id, channel, kind
and pass-sample columns), the plan's beliefs, its kinds of buyer, and this page. Neither sees the prediction, the
pass mark, the counts of sign-ups or use, the other reader's sheet, or any earlier draft of the result.

**Who** (main session, 2026-12-20, `decisions.md`; Zach can overturn): two fresh Claude Code sessions in
`~/projects/autoshed-private`, started by the main session with the same short brief, on different models (for
example Opus and Sonnet) so their mistakes are less alike. The main session doesn't mark: it has seen the prediction
and drafted the plan. It prepares the readers' input, merges the two sheets, and lists every row where the mark or
"their own" differs.

**Who settles a differing row** (Zach, 2026-12-21). The main session first works out the result with the differing rows
marked every way the readers marked them.

- **The result comes out the same every way:** the main session settles the rows, with a word of why for each.
- **Any combination changes it** (pass, fail or no clear answer): Zach settles all the differing rows.

Rows the readers agree on stand unless Zach overrules one, which is recorded the same way. Zach can overrule any row.
The settled sheet is the one the result is read from.

Replies are read **once**, at the plan's read date, not as they arrive: Zach still reads and answers replies as they
come, but marking waits until the read.

## Where the marks are kept

Replies carry names and businesses, so every sheet lives in the private repo, never in this one:

- `~/projects/autoshed-private/readings/<test-slug>/reader-a.md` and `reader-b.md`, as each reader left it;
- `~/projects/autoshed-private/readings/<test-slug>/settled.md`, with each ruling, who made it and
  why.

The public result in the brief's **Results** section gives counts only: by belief, mark, kind and channel; how many
replies in the pass sample were "their own"; how many rows Zach
settled and how many the main session did; and quotes without a name, business, city
or any detail that identifies the writer.

## Contradictions count the same

The result reports contradicting replies with the same weight and the same quoting as supporting ones, in the same
table. A result that quotes only support is incomplete.

## Reading the pre-mortem

At the read, each of the plan's three "how a pass could be false" lines gets a one-line answer: did it happen, and
what in the sheet or counts shows it. A pass with a line answered "yes" is still a pass by the mark; the line goes to
Zach beside it.
