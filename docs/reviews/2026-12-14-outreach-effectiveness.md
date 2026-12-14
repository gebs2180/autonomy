# Outreach effectiveness review

Written 2026-12-13 by a research session, for Zach. **A proposal, not a decision:** nothing here is adopted until Zach
says so, and nothing was sent, changed or set up. The brief was to review the lab's outreach as a cold-outreach and
small-business marketing specialist would, and to say plainly what to change to get more replies and sign-ups per test.

Read for this: `docs/factory.md`, `docs/outreach-autonomy.md`, `docs/metrics.md`, everything in `docs/tests/`, the
three test briefs, Counterlot's plan and list, both landing pages (code and live), and the ten Counterlot notes as
sent (in Zach's Gmail, read only). Sources for outside numbers are linked where they are used; anything marked
**guess** is this reviewer's judgment, not data.

## The short version

Counterlot's zero replies say almost nothing about card shops and a lot about the send. The notes went out together at
9:45 on a Monday night in December, to shared customer-service inboxes, from a personal Gmail address, with a
subject that reads like an ad, an ask that is large for a stranger, nothing a shop owner could look up, and no postal
address or opt-out line. Ten notes is also too few to tell a 0% idea from a 20% one.

The bigger problems are ahead, not behind:

- The O1 plan sends cold email through Resend. Resend's rules ban cold outreach outright, on the account that also
  carries the lab apps' and Rawmark's and Combpatible's sign-in mail.
- The lab's predictions (20% reply, 10% sign-up) are about double what careful cold email to tiny businesses
  earns. At 40 contacts the pass mark of 3 sign-ups fails most of the time even when the idea is fine.
- Email to a published address is the weakest of the channels the rules allow. One post in the right group, or one
  podcast host asking one question, reaches more of the niche than every list the lab has built.

## Top 7 changes, ranked by expected lift per hour of Zach's time

| # | Change | Zach's time | Why it ranks here |
|---|---|---|---|
| 1 | **Don't send cold outreach through Resend.** Use a real mailbox (Google Workspace or similar) on a domain kept for outreach. [Detail](#6-deliverability-and-the-o1-checklist) | 30 min, about $7 a month | Not a lift: it removes the one thing that could take down every app's email. Decide before any O1 setup step is done. |
| 2 | **Rewrite the notes:** plain text, no pictures, under 80 words, first line about them, one question they can answer in a line, full name and a look-up-able page. [Rewrites](#3-rewrites) | 20 min to approve | Every later send gets it for free. The largest change in reply rate per minute spent. **Guess: 1.5 to 2 times the replies.** |
| 3 | **Two follow-ups, not one, each adding something:** the page link at day 3, a reply-with-a-letter note at day 8. [Detail](#follow-up-rhythm) | 10 min to approve | Follow-ups bring in roughly 40% to 60% of all replies in the large datasets. The current single "following up once" line adds nothing to react to. |
| 4 | **One warm channel per test, before the cold list:** the podcast host for Tallybin, the local sitter network and an admin-approved group post for pet sitters. [Detail](#4-channels-beyond-cold-email) | 30 to 45 min a test | One yes from a host or admin reaches hundreds of the exact buyer with borrowed trust. **Guess: more replies than the whole cold list.** |
| 5 | **Make the sender findable:** a one-screen "who runs this" page on `autoshed.app` (it doesn't resolve today), a "who's behind this" line on each test page, full name in the From line and signature. [Detail](#sender-identity) | 15 min to approve; a session builds it | A shop owner who searched "Counterlot" on Dec 8 found nothing at all. Trust is the cheapest fix on the list. |
| 6 | **Size tests to 100 to 120 contacts and restate pass marks,** counting a "yes, send it" reply as the sign-up. [Detail](#2-benchmarks) | 15 min of decisions; agents build the lists | Doesn't raise the rate. It makes a pass or fail mean something, which is what the tests are for. |
| 7 | **Fix Counterlot's follow-up before it goes on Dec 14:** add the postal address and opt-out, send Tuesday to Thursday morning, give a new angle, and reach the six shops that were never contacted. [Detail](#what-to-do-with-the-dec-14-follow-ups) | 30 min | The last cheap shot at the only test in the field, and it closes a CAN-SPAM gap in the first notes. |

Not in the seven, on purpose: subject-line testing, send-time tuning and warm-up schedules. They are real but small,
and at these volumes they can't be measured.

## 1. Why Counterlot got no replies

### What was actually sent

The plan's template and the sent notes differ; this is the sent version, from Zach's Sent folder.

- **When:** Monday 2026-12-07, ten notes between 9:43 and 9:46 PM Eastern.
- **To:** ten of the sixteen shops, each at the shop's published address. Seven are shared role inboxes (`support@`,
  `customerservice@`, `info@`, `contact@` and the like), three are a shop's Gmail account. The six shops with only a
  form or a phone number were not contacted.
- **From:** Zach's personal Gmail. Signed "Thanks, Zach".
- **Subject:** "A free, fair way to sell your next big release".
- **Body:** about 115 words, one personalised clause per shop ("I saw how quickly seats go for your release
  events"), one embedded screenshot (each message about 92 KB), no link.
- **Not in it:** a last name, a postal address, an opt-out line, a phone number, or anything a reader could look up.

No bounce came back for any of the ten, so they were very likely delivered. Whether they reached an inbox, a
Promotions tab or a spam folder can't be known from the sending side.

### Diagnosis, in order of how much it probably cost

1. **Wrong inbox.** `support@` and `customerservice@` at a shop are order-problem queues, often a helpdesk, read by
   whoever is on the counter. A note about how the owner allocates stock is nobody's job to answer there. For a
   retail shop the owner is reached through the shop's Facebook or Instagram messages, its Discord, or the phone,
   far more than through the address on the contact page. This is the single biggest reason, and it applies to card
   shops much more than to organizers and sitters, who are owner-operators reading their own mail.
2. **Wrong month.** December is a card shop's busiest retail month. One large dataset shows December as the worst
   month for replies of any kind (0.35% against a 0.54% peak in February;
   [Belkins, 2025 campaigns](https://belkins.io/blog/cold-email-response-rates)). One shop on the list had a
   100-seat event six days after the note.
3. **The ask is too big for a first note.** "Run your next release drawing on my tool" asks a stranger to hand over
   their most valuable release, their customer list and their reputation for fairness. There is no small first
   step: no question to answer, no demo to click. The plan's own brief said "no shop has asked for software"; the
   note skipped asking whether the problem exists.
4. **Nothing to check.** A careful owner's next move is to search the name. Counterlot's site is `noindex` (it runs
   on the preview environment), `autoshed.app` doesn't resolve, the note has no link and no last name, and the
   sending address is a personal Gmail whose handle has nothing to do with card shops or software. A drawing for
   scarce product from an unverifiable stranger looks like the scams shops are warned about.
5. **The subject reads as an ad.** "A free, fair way to sell your next big release" is a headline. "Free" plus a
   benefit claim is what a staffer deletes unread. A subject that looks like a person wrote it to one shop ("your
   release drawings", "question about your pre-orders") gets opened.
6. **The first line is about the sender.** "I'm Zach, a developer and collector here in Columbus. I'm building
   Counterlot…" The one personalised clause is the third sentence, after the preview text has already been spent.
7. **Timing of day.** 9:45 PM puts the note under the next morning's order emails. Morning sends do a little better
   in the big datasets (8 AM to noon 0.54% against 0.40% for 8 to 11 PM, same Belkins study). A small effect next
   to the ones above.
8. **Ten near-identical messages with the same image in three minutes.** At this volume from an aged personal Gmail
   account it's unlikely to have tripped a filter, but it is the pattern filters look for, and an image with few
   words is a classic promotional signal. Unknown, probably minor.
9. **Compliance gap.** The plan required a postal address and a way to say no. The sent notes have "If it's not for
   you, no worries" and no address. The FTC's guide says commercial email needs a valid physical postal address and a
   clear opt-out, and that there is no exception for business-to-business mail
   ([FTC CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)).
   It didn't cost replies; it needs fixing in the follow-up. Zach's call, as legal.

**What was fine:** one note per shop, a true local line, honest about being brand new, a short plain close, no
tracking. Keep all of that.

### Is a week too early to judge?

For the first note, no: almost every reply a cold note will ever get arrives within two or three working days
(**guess**, from experience; the vendor datasets don't publish the curve). The first notes are done. What's left is
the follow-up, which in the large datasets brings in a further 40% to 60% of the replies the first note got
([Instantly](https://instantly.ai/blog/cold-email-reply-rate-benchmarks/);
[Belkins follow-up study](https://belkins.io/blog/sales-follow-up-statistics)). Forty percent of nothing is nothing,
so the follow-up has to be a better note, not a reminder.

For the idea, a week, or a month, of this sample can't judge it at all:

| If the true reply rate were… | Chance of 0 replies from 10 notes |
|---|---|
| 5% | 60% |
| 10% | 35% |
| 20% | 11% |
| 30% | 3% |

Zero of ten rules out only reply rates above roughly 26% (95% confidence). The prediction of 5 replies from 16
(31%) was the unrealistic part. Read the Counterlot result as "the send failed", not "shops don't want it".

### What to do with the Dec 14 follow-ups

Proposed, for Zach to approve or change; nothing here was drafted in his Gmail.

- **Send Tuesday Dec 15 or Wednesday Dec 16, 9 to 11 AM,** not Monday night. Spread them over the morning.
- **Reply in the same thread,** so the first note is underneath, with a new angle instead of "following up once":

  ```text
  Subject: Re: A free, fair way to sell your next big release

  Hi {shop} team,

  A shorter question than my last note: for your last sold-out release, how did you decide who got to buy:
  a line, a pre-order list, a raffle, regulars first?

  I'm a Columbus developer and collector, and I built a free drawing tool for exactly that. If it isn't a
  problem for you, a one-line "we're fine" is useful to me too.

  {First name} {Last name}
  [postal address]
  Reply "no thanks" and I won't write again.
  ```

- **Add the postal address and the opt-out line.** The virtual mailbox isn't set up; Zach decides what address to
  use this week, or holds the follow-ups until it exists.
- **The six uncontacted shops** (form or phone only) get the same question through their contact form.
- **A second, last touch in the week of Jan 11,** after the holidays, pointing at a specific upcoming release.
- **Optional, and the highest-yield move for shops:** a two-minute phone call in a quiet hour, asking only "who
  decides how you sell limited releases, and what's the best way to send them a note?" Phone isn't in-person, but it
  is Zach's time and his call. One named owner address is worth more than ten `support@` sends.
- **Don't read the result until then,** and when reading it, record it as 10 contacted by a weak send. If Zach wants
  a real answer on Counterlot, it needs a second send in January or February (the best month in the data) to 40 or
  more shops across Ohio through the owner's route.

## 2. Benchmarks

No public dataset covers hand-written notes to owner-operated local businesses. What exists is vendor data from
automated campaigns, which is a floor, and practitioner claims, which are a ceiling.

| Source | What it measured | Reply rate |
|---|---|---|
| [Belkins](https://belkins.io/blog/cold-email-response-rates) | 7.5 million emails, its 2025 client campaigns; unique replies ÷ emails sent | 0.45% overall; 0.72% to companies of 0 to 10 people; 0.57% to founders and owners; December 0.35% |
| [Smartlead](https://www.smartlead.ai/benchmarks) | 850 million emails, first half of 2026, senders of 500+ | Median sender 0.74%; top 10% 2.63%; top 5% 3.85%. First email 1.18%, falling each step. First emails under 50 words 1.47% |
| [Instantly](https://instantly.ai/blog/cold-email-reply-rate-benchmarks/) | A guide citing others; replies ÷ delivered | Calls 5% to 10% "good" for a focused campaign; first follow-up adds 40% to 50% more replies |
| [Lean B2B](https://leanb2bbook.com/blog/b2b-customer-interviews-with-cold-emails/) | An author's claim about notes asking for a research conversation; no data | Up to 30%, by the author's account |

These count any reply, including "no" and "stop". In the vendor sets positive replies are a small minority.

**What to expect for the lab (guess, with reasons).** Hand-sent, one to one, a real local sender, a researched first
line, a question instead of a pitch, owner-operators who read their own mail: all of these pull well above the
automated floor. All of the following pull down: no brand, a product that doesn't exist, published addresses that
are often shared inboxes or dead.

| Per 100 businesses contacted | Realistic range (guess) |
|---|---|
| Any reply, after the first note and two follow-ups | 6 to 15 |
| Replies that answer the question usefully | 4 to 10 |
| Say yes to early access (reply or page sign-up) | 2 to 5 |
| Bounces, from addresses read off small-business sites | 3 to 8 |
| Opt-outs or irritated replies | 1 to 3 |

Card shops sit below these ranges; solo organizers and sitters at or above them.

**What that does to the pass marks.** Tallybin and the pet-sitter test both predict about 20% replies and 10%
sign-ups, and pass at 3 sign-ups. Chance of reaching 3 sign-ups from 40 contacts:

| True sign-up rate | Chance of 3 or more from 40 | From 120 |
|---|---|---|
| 2.5% | 8% | 58% |
| 5% | 32% | 94% |
| 10% | 78% | over 99% |

At 40 contacts a perfectly good idea (5% of cold strangers signing up for something unbuilt is strong) fails two
times in three. Two fixes, both Zach's to decide, neither touching a prediction already set:

- **For tests not yet started:** 100 to 120 contacts, with the pass mark set as a count at that size.
- **Count the right thing.** With no link in the first note, a sign-up needs a reply, a second email and a form.
  Count "replied yes or asked for the page" as the interest signal, and page sign-ups as a second, stricter count.
- Tallybin's prediction and pass mark are fixed (Zach, 2026-12-07) and stay as written. Expect it to land "in
  between" and plan to read the replies, which is where its evidence was always going to come from.

## 3. Rewrites

### What changes, and why

| Change | Why |
|---|---|
| Plain text. No pictures in the first note. | Two embedded images and 60 words is a promotional shape to a filter and to a reader. Resend's own guide recommends plain text over complex HTML ([Resend](https://resend.com/docs/knowledge-base/how-do-i-avoid-gmails-spam-folder)). The mockup moves to the page, where the link in follow-up 1 shows it. |
| First line is about them, from their own site. | The lists already hold a "signal" per row ("product shopping & returns", "holiday visits only for weekly clients"). It's the preview text, and it proves the note isn't a blast. |
| The sender line moves to the middle and says what he is: a developer in Columbus deciding whether to build something. | "Deciding whether to build" is true, lowers the guard and makes the reader the expert. "I'm building a tool" is a pitch. |
| One question that takes one line to answer, with example answers. | "Notes app, spreadsheet, something else?" shows how short a reply can be. Examples raise replies because the reader doesn't have to compose. |
| Under 80 words before the footer. | The current notes run about 110 words plus two pictures. Shorter first emails do best in the one dataset that splits by length (under 50 words 1.47% against about 1.0% at 100 to 149; Smartlead, a correlation). |
| No "early access" in the first note. | Two asks (answer my question, and want early access?) halve the response to both. The offer comes in follow-up 1, with the link. |
| The link arrives in follow-up 1, inside the thread. | Keeps Zach's no-link-first rule and still gets the page in front of people who never reply. Today a non-replier never sees the page at all. |
| Follow-up 2 can be answered with one letter. | The cheapest possible reply, and it turns silence into counted evidence, including "it's fine as it is", which counts against the idea. |
| Full name in the signature; footer unchanged. | Findable sender. The footer wording is Zach's (plan, Compliance). |
| Subject in lowercase, two to five words, about their work. | Reads as a person. No "free", no benefit claim, no question that sounds like a survey. |

One new merge field is needed: `{opener}`, a single sentence per contact, written by the drafting agent from the
list's signal column and approved by Zach with the list. The envelope template allows only `{first_name}`,
`{business}` and `{city}` today; adding `{opener}` is a change to that template and is Zach's call. Rows with no
signal get a plain opener ("You organize homes around {city}.") or are sent last.

**Greeting:** use the owner's first name only where the business's own site gives it in plain view as the contact
("Hi, I'm Dana, the owner"). Otherwise "Hi {business} team". First names stay in the private send log, never in
the repo.

### Tallybin, not built yet

Subjects, to rotate (see [Measurement](#7-measurement)):

1. `product returns for clients`
2. `how you track client purchases`
3. `question from a Columbus developer`

```text
Hi {first_name or "{business} team"},

{opener: Your services page says you shop for product and handle the returns.} A question, if you have a
minute: how do you keep track of what you bought for which client, and what still has to go back? Notes
app, spreadsheet, memory?

I'm a software developer in Columbus, deciding whether to build a small tool for exactly that. Nothing
exists yet and there's nothing to buy. A one-line answer would really help.

{First name} {Last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

Follow-up 1, three business days later, same thread:

```text
In case something concrete is easier to react to, this is what I'd build:
https://tallybin.autoshed.app/?utm_source=direct-note

It isn't built. The page has a list for early access if it looks useful. Does it miss anything you'd need?

{First name}
[footer]
```

Follow-up 2, five business days after that, same thread, then stop:

```text
Last note from me. If it's quicker, reply with one letter:

A. A notes app or spreadsheet handles it fine
B. It's a nuisance, but not one I'd pay to fix
C. I'd try a tool for it

Thanks either way, and good luck with the January rush.

{First name}
[footer]
```

### Tallybin, if a working first version exists

Only once it's true. Change the middle paragraph and follow-up 1; the question, the letters and the footer stay.

Subjects: `product returns for clients` · `a returns tracker for organizers` · `question from a Columbus developer`

```text
Hi {first_name or "{business} team"},

{opener} How do you keep track of what you bought for which client, and what still has to go back?
Notes app, spreadsheet, memory?

I'm a software developer in Columbus and I built a small tracker for exactly that. It's new and rough,
and it's free for the first ten Ohio organizers who'll tell me what's wrong with it.

{First name} {Last name}
[footer]
```

Follow-up 1:

```text
Here it is, with sample data and no sign-up needed to look around: {demo link}

If you'd try it on your next client shop, reply "yes" and I'll set you up myself.

{First name}
[footer]
```

"The first ten" must be a real limit, and the demo must open without an account. A working version changes the ask
from "tell me about your problem" to "try this", which is a bigger ask; expect fewer replies but far better ones.

### Pet sitters, not built yet (January)

Subjects:

1. `holiday cancellations`
2. `who got your freed Christmas slots`
3. `question from a Columbus developer`

```text
Hi {first_name or "{business} team"},

{opener: Your FAQ says holiday visits go to your weekly clients first.} A question now that the rush is
over: when someone cancelled over Christmas, how did you decide who got the slot? A list, texts,
whoever asked first?

I'm a software developer in Columbus, deciding whether to build a small holiday waitlist for sitters:
regulars first, and a freed slot offered to the next client automatically. Nothing exists yet and
there's nothing to buy. A one-line answer would really help.

{First name} {Last name}
Autoshed · [postal address]
Reply "no thanks" and I won't write again.
```

Follow-up 1, three business days later:

```text
In case something concrete is easier to react to, this is what I'd build:
https://{name}.autoshed.app/?utm_source=direct-note

It isn't built, and it would sit beside your booking tool, not replace it. The page has an early-access
list. Which booking tool do you use? That decides what I'd build first.

{First name}
[footer]
```

Follow-up 2, five business days later, then stop:

```text
Last note from me. If it's quicker, reply with one letter:

A. First come, first served works fine for me
B. It's a headache at the holidays, but not one I'd pay to fix
C. I'd try a waitlist tool, if it worked beside my booking tool
D. Only if it were built into the tool I already use

Thanks either way.

{First name}
[footer]
```

Letter D matters: the brief names double entry as the main reason a sitter wouldn't pay, and this counts it.

### Pet sitters, if a working first version exists

Subjects: `holiday cancellations` · `a holiday waitlist for sitters` · `question from a Columbus developer`

```text
Hi {first_name or "{business} team"},

{opener} When someone cancelled over Christmas, how did you decide who got the slot?

I'm a software developer in Columbus and I built a small holiday waitlist for sitters: regulars first,
and a freed slot offered to the next client automatically. It's new, and free through spring break for
the first ten Ohio sitters who'll tell me what's wrong with it.

{First name} {Last name}
[footer]
```

Follow-up 1: the demo link with sample data, and "reply 'yes' and I'll set up your spring-break list with you."
Spring break and Easter (2027-03-28) give the offer a real date.

### Contact forms

Same note, same length. A form goes straight to the owner at most solo businesses, so it is often the better
route, not the fallback. Drop the 750-character description of the screen: it turns a question into a brochure.
Forms can't thread, so a form contact gets one follow-up by email if an address exists, or none.

### Follow-up rhythm

| Touch | When | Job |
|---|---|---|
| First note | Tuesday to Thursday, 9 to 11 AM local | One question |
| Follow-up 1 | 3 business days later | Something to look at: the link |
| Follow-up 2 | 5 business days after that | The cheapest possible reply, and a clear end |

Three touches over about two weeks, then never again. The current plan is one follow-up after five business days.
Two is still restrained: complaints climb at the fourth and later touches, not the second or third
([Belkins follow-up study](https://belkins.io/blog/sales-follow-up-statistics)). The envelope's "one follow-up" field
would change; that's Zach's call.

## 4. Channels beyond cold email

All within the rules: no paid ads, nothing in person, no scripted reading of Reddit. Posting, joining and messaging
from Zach's own accounts are his to do by hand. Reach figures are **guesses** unless a source is given.

| Channel | Reach | Zach's effort | What an agent can do | Verdict |
|---|---|---|---|---|
| **The podcast that voiced the problem** (Tallybin's three best pieces of evidence are episodes of one organizer podcast) | Its whole audience and coaching community; hundreds to low thousands of working organizers | One email to the host, 15 min: "your episodes are why I'm looking at this; would you ask your members one question, or let me share a free tracker sheet?" | Draft the pitch, find the host's published contact route, prepare the free sheet | **Do first for Tallybin.** A host's "has anyone solved this?" is worth more than the 37-row list. |
| **Local and state association chapters** | NAPO-Ohio: one chapter's members, meeting every two months. Central Ohio pet-sitter network: a few dozen local sitters, including two rows on the list | 20 min: one note to the chapter's program or partner contact asking whether a member survey question or a ten-minute video slot is welcome | Read each chapter's terms and partner page first; draft the note; never use a member directory as a list | **Do, by asking, not by joining.** NAPO-Ohio sells a Business Partner membership ($245 or $150 a year, board-approved; [NAPO-Ohio](https://napoohio.wildapricot.org/associates)) that lets a company present itself to the members. It's money and arguably advertising: Zach's call, and not before an idea passes. |
| **National associations** (PSI, NAPPS) | PSI over 4,000 member businesses; NAPPS about 2,000 | — | — | **Skip.** Access is sold as advertising packages (NAPPS from about $750). Outside the no-ads rule. |
| **Facebook groups for the trade** (organizer business groups, pet-sitter business groups) | Thousands of members a group; a good question draws 5 to 30 answers | 20 to 30 min a test: join, message the admin for permission, post, answer comments for two days | Draft the admin message and the post; turn pasted comments into counted evidence. Can't read or post there | **Do for the pet-sitter test.** Lead with the question, not the product. Most groups ban promotion and allow "how do you handle…". Ask the admin first, every time. |
| **"Give before asking" tool** | Whoever the other channels reach, plus search later | 10 min to approve | Build it in an hour: a returns-tracker sheet for organizers, a holiday slot planner for sitters, a release-drawing rules checklist for shops. Hosted on the test page, no email gate, with a download count | **Do one per test.** Its main job is to give the podcast host, the group admin and follow-up 1 something worth passing on. Use counts are weak evidence on their own. |
| **Warm intros** | 2 to 6 businesses a test | 15 min: ask friends and family "who's your pet sitter?" or "have you hired an organizer?", and write to the shops Zach buys from as a customer | Draft the ask; draft the intro note | **Do, every test.** Small numbers, but an introduced owner replies most of the time and will talk for twenty minutes. Zach being a real customer of Columbus card shops is the strongest unused asset Counterlot has. |
| **A business's own Facebook page, Instagram or Discord, by hand** | The same list, reached where the owner actually reads | 2 to 3 min a contact | Draft the short message; find the page from the business's own site | **Use for card shops; hold for the others.** It means recording a social route, which the list rules exclude today. A rule change, so Zach's call. |
| **Newsletters, trade blogs and suppliers** (organizer business blogs, sitter insurance and coaching newsletters) | Hundreds to thousands, slow | 30 min a pitch, weeks of wait | Research who publishes what and whether they take guest notes; draft pitches | **Later.** Worth it once an idea has passed and there's something to show. Too slow for a three-week test. |
| **Local Slack or Discord communities** | Columbus tech and startup groups hold developers, not sitters or organizers | — | — | **Skip for buyers.** Useful only for warm intros ("anyone know a card shop owner?"). |
| **Nextdoor for business** | Neighbours, meaning the buyers' customers, not the buyers | — | — | **Skip.** A business page there advertises to households. The useful part (finding sitters who post) is the same list by a worse route. |

Order per test: warm intros and the one trusted voice first (week 0), the cold list second (weeks 1 to 3), the group
post in week 2 when there is a free tool and a few answers to quote. Record the channel on every reply and sign-up;
the page's `utm_source` already supports this (`direct-note` today; add `group`, `host`, `intro`).

## 5. List building

**Sources.** The lists are built the right way (the business's own site, its published route, nothing bought or
scraped from directories). To get from 35 to 120 without lowering that bar:

- **Widen the area before lowering the quality.** Ohio's other metros (Dayton, Toledo, Akron), then Indianapolis,
  Pittsburgh, Louisville and Detroit. "A developer in Columbus" still reads as a neighbour across the Midwest. A
  fresh legal check is needed only outside the US.
- **Discovery through maps and "best of" lists, contact from the business's own site.** Map listings, local
  magazine round-ups and chamber-of-commerce member pages are good for finding names. The address still comes only
  from the business's own site.
- **Directory terms, read once and recorded.** PSI's locator and the local sitter network are marked "terms
  unread". An agent reads them (by web fetch, not a browser script) and records allowed or not. NAPO chapter
  directories stay off limits; their terms are clear.
- **Don't spend the niche.** There are roughly 3,500 NAPO members and 4,000 PSI businesses in the country. A
  120-contact test uses about 3% of the niche; a note this polite doesn't burn them, a bad one does.

**Sizing.** 100 to 120 per test (see [Benchmarks](#2-benchmarks)). At the envelope's 10 sends a day, with
follow-ups counted, that is about five weeks. Either accept that, or raise the cap to 20 a day once the mailbox has
two clean weeks behind it.

**Segmentation.** Keep the three priority tiers; they are the best thing in the lists. Add three columns an agent
can fill from the site:

| Column | Values | Use |
|---|---|---|
| Size | solo, small team, franchise | Franchises are already dropped. Solo owners reply most; teams have the bigger problem. |
| Route | named address, role address, free-mail address, form | Predicts whether the owner reads it. Report replies by route. |
| Tool named (sitters) | Time To Pet, Precise Petcare, other, none | The double-entry question, answered before sending. |

Don't send by tier order. Sending the best rows first, with the first-draft note, in the warm-up week, spends the
strongest prospects on the weakest send. Mix tiers within each day.

**Personalisation without being creepy.** One sentence, about the business, from a page the business wrote to be
read by customers: its services, policies or FAQ. Never the owner's personal details, family, home, reviews by
clients, social posts or anything that needed digging. Never a compliment ("love your site"), which reads as
automated. The test: would the owner be comfortable hearing where the detail came from? "Your FAQ says…" passes.

**Verifying addresses before sending.** At this size no paid verifier is needed:

- Re-load the site within seven days of sending and read the address again (already the rule).
- Check that the address's domain has mail records (`nslookup -type=mx domain`); an agent can do this for the whole
  list in a minute. No record, no send.
- Treat sites with an old copyright year (2014 to 2020) as likely dead: send them last, or drop them.
- Free-mail addresses can't be checked without sending. Expect most bounces there.
- **The stop rule needs a count, not a rate.** "5% bounce rate" at 40 contacts is 2 bounces, and one dead address in
  the first five sends is 20%. Proposed: pause and re-check the list at 3 bounces in any 20 sends; stop the test at
  2 complaints (unchanged).

## 6. Deliverability, and the O1 checklist

### The blocker: Resend doesn't allow this

`docs/tests/outreach-o1-setup-checklist.md` sends outreach from Gmail through Resend's SMTP (step 9), and the plan
has the O2 agent send through Resend's API. Resend's acceptable-use policy, read 2026-12-13:

The policy's list of prohibited purposes bans "unsolicited messages of any kind, including cold outreach"
([Resend acceptable use policy](https://resend.com/legal/acceptable-use)).

The same page says all mail must go to recipients who have explicitly opted in, that the policy is stricter than
the law on purpose, that complaint rates must stay under 0.08% and bounces under 4%, and that an account over those
lines can be shut down without warning.

Why this is first on the list:

- The Resend account is shared. It sends the lab apps' mail, and Rawmark's and Combpatible's sign-in and receipt
  mail. One suspended account stops password resets in production for all of them.
- The thresholds can't be met by cold mail at this size: one complaint in 40 sends is 2.5%, thirty times the limit,
  and two bounces in 40 is 5%.
- It doesn't matter that the volume is tiny or that Zach presses send. The policy is about consent, not volume.

**Proposed instead** (accounts and money: Zach's):

- A real mailbox for outreach: Google Workspace (about $7 a month, the alternative the plan already names) or a
  comparable mail host, on the outreach domain. Mail sent one at a time from a mailbox is ordinary business
  correspondence. The provider's own bulk-mail rules still apply and should be read before O2.
- Keep everything else in O1: the reply Worker and digest can stay (forward or fetch replies into it), the
  suppression list, the envelope, the send log.
- Resend stays for what it's for: the digest and the apps' transactional mail.
- **O2 changes shape.** `send_outreach` would send through the mailbox's own API with the same envelope checks, or
  create drafts that Zach releases in one click. Decide that at O1's gate, not now.
- Tell the Rawmark and Combpatible main sessions: the shared account's rules matter to them too.

Until Zach decides, steps 1, 6, 9 and 10 of the checklist (the Resend domain, keys and Gmail "Send mail as") should
wait. The DNS work for replies doesn't depend on Resend, except the DKIM and return-path records.

### Sender identity

- **`autoshed.app` doesn't resolve.** Both mail filters and people check the root of a sending domain. Resend's own
  deliverability guide says to host a website on the domain mail comes from, especially a new one
  ([Resend](https://resend.com/docs/knowledge-base/how-do-i-avoid-gmails-spam-folder)). One plain page: what
  Autoshed is, that one developer in Columbus runs it, how to reach him, how to opt out.
- **The test pages name nobody.** No person, no "who runs this", only a privacy address. Add one line under the
  form: who's behind it and why. The page check's blind tester already flagged that the page doesn't say who runs it.
- **The test pages are `noindex`,** so a search for "Tallybin" finds nothing. Either let the page be indexed while
  a test runs, or accept that the `autoshed.app` page is the only thing a search will find and make sure it exists.
- **From line:** first and last name, not "Zach". The signature the same.
- **"hello.autoshed.app"** is fine as a sending subdomain. It should redirect to the root page when opened in a
  browser; today it times out.

### Warm-up

The checklist's schedule (0 to 2 a day until Jan 4, 5 a day in week one, then 10) is sensible and conservative.
Two changes:

- **Make the Dec 14 to Jan 4 phase real, not optional.** Two or three genuine conversations a day from the new
  address with people who will reply, across Gmail, Outlook, Yahoo and iCloud. Replies are the signal that matters.
  Google's guidance is to start with low volume to engaged recipients and raise it slowly
  ([Google sender guidelines](https://support.google.com/a/answer/81126)).
- **Be honest about what warm-up buys.** At 10 a day, volume ramps matter little. What decides placement is
  authentication passing, people replying, nobody pressing "spam" and few bounces. Google wants complaint rates
  under 0.1% and never at 0.3%; at this size a single complaint is over the line for that day, so the note's tone
  and the opt-out line are the deliverability plan.

### Content

- **Plain text, no pictures, in the first note.** See the rewrites. A plain-text note from a mailbox is
  indistinguishable from ordinary correspondence, which is the point.
- **At most one link, on the sending domain's family, from follow-up 1.** `tallybin.autoshed.app` matches
  `hello.autoshed.app`, which is what filters and readers want to see. No link shorteners, no tracking redirects.
- **No open or click tracking, ever.** Already the lab's rule. If any mail does go through Resend, its tracking is
  off by default per domain; leave it off.
- **No attachments.** A stranger's attachment is the malware pattern.
- **Words to avoid in subjects:** free, offer, early access, exclamation marks, all capitals.

### Other notes on the checklist

- **Step 10's header test** goes to one mailbox. Send it to four (Gmail, Outlook, Yahoo, iCloud) and check the
  folder as well as the headers. Repeat with each test's real first note before its first send: a seed test.
- **DMARC at `p=none`, moving to quarantine after two clean weeks:** right.
- **Google Postmaster Tools:** free to add, but shows nothing under roughly a hundred messages a day to Gmail. Not
  worth a step yet.
- **Bounces:** the checklist reads them in Resend's dashboard. With a mailbox they come back to the inbox as
  delivery failures, which the reply Worker can label; a small change to the Worker's labels.
- **A `List-Unsubscribe` header** can't be set from a normal mail client and isn't required under 5,000 messages a
  day. Add it when an agent sends through an API.
- **Contact forms bypass all of this,** and are fine.

## 7. Measurement

### What to record per send

The private send log has `test_id, contact_email, business, template, sent_at, edited, notes`. Add these columns
(the recording script ignores extras, so nothing breaks):

| Column | Values |
|---|---|
| `channel` | cold email, form, intro, host, group, page message |
| `route` | named, role, free-mail, form |
| `tier` | 1, 2, 3 |
| `segment` | solo, team; for sitters, the booking tool |
| `subject` | A, B, C |
| `variant` | the one body variable under test, if any |
| `opener` | signal, plain |
| `send_slot` | weekday and hour |
| `touch` | which touch drew the reply: 1, 2, 3 |
| `reply_class` | none, auto, opt-out, no, answer, yes |
| `answer_letter` | A to D, from follow-up 2 |
| `hours_to_reply` | a number |
| `signed_up` | date |

Report each test as a funnel: contacted, delivered, replied by touch, useful answers, yes, signed up, with bounces
and opt-outs beside it. Opens are not measured and shouldn't be.

### A/B testing honestly at this size

With 100 contacts split in two, a variant has to more than triple the reply rate (say 5% to 18%) to be detected
with the usual confidence. Nothing in a subject line does that. So:

- **Test one thing per test, and only a big thing:** question-first against offer-first; first note with the link
  against without; cold email against form. Never wording.
- **Assign by alternation within each tier,** before sending, in the list file. Not by who Zach feels like writing
  to that morning.
- **Rotate the three subjects for variety and to avoid identical messages,** and record which was used. Don't
  report a winner from one test.
- **Pool across tests.** Keep the variable's definition identical across niches and add the counts. After five or
  six tests there are 500 contacts, which can detect a doubling. This is the real reason to keep the log tidy.
- **Report counts with a range, never a bare percentage.** "4 of 52 (plausibly 2% to 18%)" is honest; "7.7%" isn't.
- **Say in advance what would change the next send.** If nothing would, don't run the comparison.
- **Read the words before the numbers.** Six replies in the buyer's own words will teach more than any split at
  this size. The current plans already say to group answers by what they say; keep that as the main result.

### Additions to `metrics.md`, when Zach adopts any of this

Replies by touch, yes-replies as their own column next to page sign-ups, and channel on every row. Not edited here.

## 8. What an agent can own, and what stays with Zach

| Work | O1 (now) | O2 (after the gate) | Always Zach |
|---|---|---|---|
| Build and re-check lists, segments and mail-record checks | Agent | Agent | Approves the list |
| Write `{opener}` lines from each site | Agent drafts; Zach approves with the list | Same | Spot-checks |
| Draft notes and both follow-ups from the approved templates | Agent | Agent | Approves the templates in the envelope |
| Send from the mailbox | Zach | Agent, inside the envelope, if the mail provider's rules allow it | The envelope; the kill switch |
| Seed tests before a test's first send | Agent prepares; Zach sends and checks folders | Agent sends to seed addresses Zach owns | — |
| Label replies; count letters; keep the suppression list | Agent (the reply Worker) | Agent | Checks mislabels |
| Answer a reply | Zach | Agent drafts; Zach approves each | Anything about money, law, a complaint, or an angry reply |
| Send the page link to someone who asked for it | Zach | Agent could, as a fixed template: the one reply worth automating first | Decides whether to allow it |
| Free tools (sheets, checklists) | Agent builds; Zach approves | Same | — |
| Research channels, read directory and group terms, draft host and admin pitches and posts | Agent | Agent | Sends every one; joins and posts from his own accounts |
| Phone calls, warm intros, anything from a personal account | — | — | Zach |
| Accounts, the mail provider, the domain, the postal address, footer wording | Sessions prepare | Sessions prepare | Zach |
| Reading the result and deciding build, hold or drop | Main session drafts | Same | Zach |

Three safety notes for O2, beyond what the plan has:

- **The O1 gate measures the wrong thing for effectiveness.** "10% or fewer drafts edited" rewards templates that
  need no editing, which is exactly the fixed, word-for-word note. If `{opener}` is adopted, count an opener
  rewrite as an edit so the gate still tests the agent's judgment, and add "no opener states something the site
  doesn't say" to the error list. A wrong fact about someone's business in line one is worse than a typo.
- **Cap by replies as well as sends.** An agent that sends 20 a day can create more replies than Zach can answer
  inside a day, and a slow answer wastes the reply. Pause new first notes while more than five replies wait.
- **Angry or confused replies stop the test for a human look,** not only complaints. Two "who are you and how did
  you get this address?" replies mean the note is wrong, long before a spam button is pressed.

## Decisions this asks of Zach

Through the main session. None is recorded as made.

1. Stop the Resend route for outreach, and choose a mailbox provider. Tell the Rawmark and Combpatible sessions.
2. Counterlot's Dec 14 follow-ups: the address to use, the proposed text, the day, and whether to phone.
3. The rewritten notes and the two-follow-up rhythm, for Tallybin's six waiting drafts and the pet-sitter envelope.
4. `{opener}` as a fourth merge field, and how an opener edit counts toward O1's gate.
5. Test size (100 to 120) and what counts as a sign-up, for tests not yet started.
6. Which warm channel to try first: the podcast host for Tallybin is the recommendation.
7. A "who runs this" page on `autoshed.app`, a line on each test page, and full name as the sender.
8. Whether a business's own social page or Discord may be recorded as a contact route for card shops.

## What this review didn't do

- No email, form, post or message was sent, and no draft was created or changed in Gmail.
- The six Tallybin drafts weren't re-read; the validation doc's description of them was used.
- Facebook groups, the podcast community's size and the local sitter network's rules weren't read. Reach figures
  for them are guesses.
- PSI's advertising page returned an error; its options are taken from search results. A founder's write-up of 212
  cold emails to lawn-care businesses, the closest public case to the lab's, refused reading and isn't cited.
- The mail providers' own rules for agent-sent outreach (for O2) weren't read. That is the next thing to check once
  a provider is chosen.
