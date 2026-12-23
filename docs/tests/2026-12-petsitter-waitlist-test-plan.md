# Pet-sitter holiday waitlist demand test: outreach plan

**Status (2026-12-15): chosen, not started.** Zach made this the first O1 test, sending from Jan 5, on 2026-12-10
(`docs/decisions.md`, outreach autonomy plan); it now starts Wed Jan 6, after Bowerkeep's first 30 (Zach, 2026-12-23).
D2 (Zach, 2026-12-15) changed how it is sent: a Google Workspace mailbox, the outreach review's notes, two follow-ups,
an `{opener}` per sitter, 100 to 120 contacts with two counts, warm channels first and stop rules per channel. This
plan and the [envelope](2026-12-petsitter-waitlist-envelope.md) are updated to match. The prediction and pass mark
were set 2026-12-15, the list was approved 2026-12-20 (C5) and rival names are allowed (C6); the name is **Sitslot**
(Zach, 2026-12-21; clear in his USPTO search the same day).

**D1 answered for this test** (main session, 2026-12-20, `decisions.md`): sitters get an accurate preview page, the
waitlist page, not a working app. This is a waitlist test by design, and building the app is held for a pass. The
"if D1 builds first" text below is kept for that case and does not apply now.

Draft for Zach, 2026-12-09. This plan, the
[brief](../../briefs/2026-12-09-petsitter-holiday-waitlist.md), the
[outreach list](2026-12-petsitter-outreach-list-columbus.md) and the
[mockup](assets/2026-12-petsitter-app-mockup.html) exist so that notes can go out when Zach says. Nothing is built,
registered or sent, and no money is spent.

Modelled on Bowerkeep's plan ([2026-12-organizer-ledger-test-plan.md](2026-12-organizer-ledger-test-plan.md)), with
the lab's lessons kept: no paid ads, no in-person outreach, no link in the first note, nothing shown as built that
isn't, a postal address in each note, and no people-named emails in this public repo.

## Why this test

The deep check (2026-12-09) scored evidence 6 and willingness to pay 5, a sum of 11, over the test bar of 8: the only
one of five niches checked that day with a test verdict. Sitters are shown asking a vendor for daily limits and open
slots shown to clients; PSI says 53% of members expect to be fully booked 2–3 weeks before a holiday; and waitlists
are sold to boarding facilities, not to in-home sitters. The test has to answer what the research couldn't:

1. Do sitters call "who gets a freed holiday slot" a problem in their own words, or is first come, first served fine?
2. Will they give a business email for a tool that sits beside their main booking tool? Double entry is the main
   reason a sitter might not pay, so the page and the notes ask which tool they use.

## The offer

**If D1 keeps a page:** there is no working product. The offer is a place on the early list for a small holiday
waitlist: one request page per sitter, a daily limit, an order rule (regulars first, then time of request), and an
email offer to the next client when a slot frees. The page says plainly that it isn't built and shows the planned $8 a
month. It promises nothing else: no import from Time To Pet or Precise Petcare, no payments, no keys or access codes.

**If D1 builds first:** the same features, working, free through spring break for the first ten Ohio sitters, with a
demo that opens without an account. The offer is to try it, not to join a list.

## The test

Four counts, for sitters, not visitors. D2 adds the interest count: with no link in the first note, a sign-up needs
a reply, a second email and a form, so "yes" in a reply is the first signal and the page sign-up the stricter one.

| Step | Counts a sitter when... |
|---|---|
| 1. **Contacted** | A note reached the sitter's public business email or contact form. A bounce or a form error is logged but doesn't count. |
| 2. **Replied** | Any reply. A reply that answers the one question counts as evidence, whatever it says; so does a letter from follow-up 2. |
| 3. **Interest** | The sitter replied yes or asked for the page (or, with a first version, asked to be set up). |
| 4. **Signed up** | The sitter joined the early list on the page with a business email (or, with a first version, started using it). A "sounds interesting" in an email is interest, not a sign-up. |

- **Contacted → replied** with an answer: whether sitters recognise the problem. "First come, first served, it's
  fine" (letter A) is a real answer and counts against the idea.
- **Replied → interest → signed up:** whether they want a tool for it.
- **The booking-tool answer** (a field on the page, letter D, and often in replies): how many would need it inside the
  tool they already pay for. Not part of the pass mark; read it for the build decision.
- Count each sitter once, at the furthest step reached, and record the channel that reached them.

### Prediction (set by Zach, 2026-12-15; never edited)

Zach accepted it as proposed. It is copied into the brief and never edited. Set as counts
at 110 contacts (D2), from the outreach review's ranges for hand-sent notes to owner-operators (section 2, a guess):

- Of about 110 sitters contacted from the list: **about 12 reply, 5 show interest, 2 sign up.** At least 3 replies
  describe deciding who gets a freed slot, or turning regulars away, in their own words.
- **Confidence:** low. The evidence is stronger than Bowerkeep's and January is quieter than the rush, but cold notes
  from a stranger draw few replies and the page offers something unbuilt.
- Fewer than 60 contacted means nothing yet.

### Pass mark (set by Zach, 2026-12-15, before any note was sent)

Gate 1's success measure, separate from the prediction. Unlike Bowerkeep, this would be a critic-style pick (the deep
check said test), not an override of a hold. Counted on the list (cold email and forms); the warm channels' answers
and sign-ups are reported beside it by channel, so the list's result stays comparable with other tests.

- **Pass:** at least 5 sitters show interest, **and** at least 2 sign up, **and** at least 3 replies describe the
  problem as their own.
- **Drop:** at most 1 sitter shows interest and no reply calls it a problem.
- **Anything in between:** read the replies, then Zach decides build, drop or retest.
- **Not a pass condition, but read it:** if most sitters who answer pick D or say they'd only use it inside their main
  tool, note that before any build. It points to an integration or to selling the idea to the vendor, not a
  stand-alone app.

## Reading replies

Replies are read by the rules in [`templates/reading-replies.md`](../templates/reading-replies.md) (Zach,
2026-12-20). Written before the first send; the beliefs are frozen like the prediction. The pass mark above doesn't
change: these rules decide only which replies count as describing the problem as their own.

**Beliefs** (from "Why this test"):

1. Sitters who are full over a holiday have to decide who gets a freed slot, or turn regulars away, and it costs
   them: texts, callbacks, an upset regular. "First come, first served, it's fine" (letter A) contradicts it.
2. A sitter with the problem will keep the holiday list in a tool beside their booking tool. Letter D, or "only if
   it's inside Time To Pet", contradicts it.
3. Sitters will act on it in January, months before the next holiday: show interest or sign up now, not "ask me in
   November".

**Kinds of buyer**, recorded in the private send log from each sitter's site when the list is approved:

- solo in-home sitter;
- sitting business with staff;
- walking-first business that also sits;
- other.

The booking tool named (page field, letter D, replies) is reported as a second breakdown, since belief 2 depends on it.

**Their own, for this test:** the reply describes the writer deciding who gets a freed holiday slot, or turning
regulars away (the prediction's wording). The pass sample is the list (cold email and forms); warm-channel replies
are marked the same way and reported beside it.

### How a pass could be false

1. **Goodwill, not need:** the interest, sign-ups or "own" replies come from the group post, intros or people who
   know Zach. Shown by the channel column: the pass counts from the list only, and any sitter who mentions knowing
   him.
2. **Politeness and hindsight:** in January, "yes, holidays are crazy" agrees with the question without a slot ever
   decided, and "send me the page" costs nothing. Shown by quotes marked "not their own", and by interest that never
   becomes a sign-up.
3. **One outlet or one tool:** the support all comes from one kind of sitter, one city, the one podcast's listeners,
   or users of one booking tool who would want it inside that tool. Shown by the breadth counts, the booking-tool
   breakdown and the share of letter D.

## Channels, in order

From D2 and the [creator-channels research](../research/2026-12-creator-channels.md): warm channels first (week 0),
the list second. Contacting anyone through a warm channel is Zach's, from his own accounts; agents draft.

The free sheet: [`sitter-holiday-slot-planner.xlsx`](../outreach/free-tools/sitter-holiday-slot-planner.xlsx),
described in the [free tools README](../outreach/free-tools/README.md).

| # | Channel | When | What | Stop rule (G10, set now) |
|---|---|---|---|---|
| 1 | **The weekly sitter podcast's guest form** (P1 in the research) | Week of Dec 28 or Jan 4 | One note through the guest form, built around holiday capacity, offering a free holiday slot planner (a sheet) as something to share | One follow-up after 7 days; no answer 14 days after the first note closes it for this test |
| 2 | **The dog-walker business group's admin** (P3) | Same week | Ask the admin first whether a "how do you handle holiday overflow?" question is welcome; post only with a yes, from Zach's own account | No admin answer in 7 days closes it. One post; answer comments for two days; no second post |
| 3 | ~~**Warm intros**~~ | — | **Dropped** (Zach, 2026-12-20): asking friends doesn't repeat across the number of apps the lab plans to test | — |
| 4 | **The list**: cold email and contact forms | Jan 6 to Feb 24, first notes | The [envelope](2026-12-petsitter-waitlist-envelope.md) | The envelope's stop rules: per contact, per test, cold-email checkpoint, forms |

Links carry the channel: `direct-note` for the list, `host` and `group` for the others. The per-channel
tracked-link format is being built in another session (`autoshed.app/go/<channel>/<campaign>` proposed); until it is
merged, the page's `utm_source` does this job. The outreach review advises no tracking redirects in cold mail, so which
form the list's notes use is settled through the main session before the envelope is approved.

## Timing

- **First notes:** Tuesday to Thursday, 9 to 11 AM Eastern, Wed Jan 6 to Wed Feb 24, 2027, once Bowerkeep's first 30
  have gone, then sharing each day's first notes with it (Zach, 2026-12-23). Follow-ups three and then five business
  days later, going first under the mailbox cap, with Martin Luther King Jr. Day and Presidents' Day skipped; the last
  follow-up 2 goes about Mon Mar 8. Reaching 120 adds about a week. The envelope has the schedule. (Was Jan 5 to 21,
  last follow-up 2 about Feb 2, before follow-ups first and MLK Day.)
- **Why January still works:** the question looks back at the holidays while the memory is fresh, and sitters are
  quieter. PSI says 53% of sitters start taking holiday bookings six months ahead, so summer requests start arriving
  in January and February: the next booking windows are spring break and Easter (2027-03-28), then summer.
- **Reading the result:** 14 days after the last follow-up 2, about **Mon Mar 22, 2027** (a week later at 120).

## Before anything is sent

1. ~~**D1:** page or working first version.~~ The preview page (2026-12-20); the envelope uses the page notes.
2. ~~**Prediction and pass mark.**~~ Set by Zach, 2026-12-15 (above).
3. **Name:** Sitslot, chosen by Zach, 2026-12-21. His USPTO search came back clear the same day.
4. **The page (or the demo) exists** at `sitslot.autoshed.app`, built from `gebs2180/app-template`, with the copy
   below. Zach creates the repo and deploys, as for Bowerkeep.
5. **The page matches the notes and the mockup.** Read them together before sending.
   - **Page check passed** (2026-12-22, [page-check.md](page-check.md)): one critique round, layout points fixed; the
     blind test passed on the phone and desktop first screens.
   - **A "who's behind this" line** on the page, naming Zach and linking the `autoshed.app` page (D2).
6. **The list:** Zach approves the [outreach list](2026-12-petsitter-outreach-list-columbus.md) and the added cities'
   rows to reach 100 to 120, with an opener for each.
7. **The mailbox** is set up (queue A4 done 2026-12-15); the seed test and the footer's postal address wait on A1
   ([setup checklist](outreach-o1-setup-checklist.md)).
8. **The envelope** is approved.

## Landing-page copy

For the "page" option of D1. Draft for the page, in the order it appears. The name is Sitslot (Zach, 2026-12-21).

**Headline:** Your holiday waitlist: regulars first, cancellations offered in order.

**Subheading:** For pet sitters: when you're full for Christmas, every cancellation turns into texts and callbacks.
Sitslot will keep one list for each holiday and email a freed slot to the right client, in your order, while you work.
("For pet sitters" added by the main session, 2026-12-21, after the blind test; "will" and "email", and the headline
without "automatically", 2026-12-22, because nothing is built yet.)

**Badge:** Not built yet. Join the early list to shape it.

**How it will work** (three steps):

1. **Set your limit.** Say how many visits you can take each day over a holiday. Share one request page with your
   clients; they see which days are open and which are full.
2. **Requests line up in your order.** Regulars first, then by when they asked. You can move anyone by hand. You
   approve every booking; nothing is booked until you say yes.
3. **A cancellation offers itself.** When a slot frees, the next client gets an email offer. If they say yes, you approve
   the booking. If they don't answer in time, it goes to the next one.

**Works beside your booking tool:** keep using Time To Pet, Precise Petcare or whatever you use now. Sitslot will hold
the holiday list; you enter the confirmed booking in your own tool as you do today. (Plain about the double entry, on
purpose: the answers tell us whether that's a deal-breaker.)

**Planned price:** $8 a month for your business. Nothing to pay now.

**Join the early-access list** (form):

- Business email (required)
- Business name (optional)
- City (optional)
- Which booking tool do you use? (optional): Time To Pet · Precise Petcare · Pet Sitter Plus · Other · None, I use
  paper, texts or a spreadsheet
- When you're full for a holiday, how do you decide who gets a cancelled slot, and where do you keep the list?
  (optional, free text)
- Button: Join the list

**Who's behind this** (D2): one line under the form naming Zach as the developer in Columbus who runs it, linking the
`autoshed.app` page.

**Privacy** (reworded by the main session, 2026-12-21, to match what the code stores):

> We store your business email and the answers you give here, with the date and which link brought you, to tell you if and
> when Sitslot is ready and to learn how sitters handle holiday bookings. No tracking pixels, and we never share it. Ask
> us to delete it any time at `privacy@autoshed.app`.
>
> We also count page views by day and source, without cookies. To stop spam, we keep a scrambled form of your network
> address when you use the form, and delete it at the next visit to this site after a day. Cloudflare hosts this site
> and runs the spam check.

Notes for whoever builds the page:

- Same build as Bowerkeep's: app template, preview environment, Turnstile and a honeypot, `utm_source` recorded so
  sign-ups can be counted by channel. The page may be indexed, so a sitter who
  searches the name finds it (main session, 2026-12-21, `decisions.md`).
- Naming Time To Pet and Precise Petcare is plain description of what a sitter already uses, with no logos and no
  claimed link. Zach chose to name them (2026-12-20).
- The page promises what the mockup shows: daily limit, open and full days shown to clients, regulars-first order,
  manual reordering, approval before booking, email offers with a time limit. Nothing more.

## The mockup

[assets/2026-12-petsitter-app-mockup.html](assets/2026-12-petsitter-app-mockup.html), rendered the same way as
Bowerkeep's (headless Edge at 1040×720). It carries the banner "Mockup of the planned app: not built yet. Sample data."
and shows `[App name]` until a name is chosen. Clients are "Client 11" and so on, with no names. Under D2 it appears
on the page only, not in any note.

What it shows, each tied to a line of the page copy:

| Mockup element | Page line |
|---|---|
| A week's days with "6/6 Full", "5/6, 1 freed" and "4/6, 2 open" | Step 1: a daily limit; clients see open and full days |
| A waitlist ordered "Regulars first, then by time of request", with a note on why a regular passed an earlier asker | Step 2: regulars first, then by when they asked |
| "Offer sent to Client 11. If there's no answer by 8 PM, it goes to the next." | Step 3: an email offer, and on to the next if unanswered |
| "What clients see": open visits for one day, the rest "full, join the waitlist" | Step 1: one request page per sitter |
| "You approve each booking. Nothing is booked until you say yes." | Step 2: approval before booking |

The mockup doesn't show manual reordering; the page mentions it. Fine either way, but don't add features to one
without the other.

## How sitters are reached

- **Sitters' own websites only,** for the list. Today: 32 independent in-home sitters in and around Columbus in
  [2026-12-petsitter-outreach-list-columbus.md](2026-12-petsitter-outreach-list-columbus.md), ranked by what each site
  says about holidays and capacity. To reach 100 to 120 (D2), an agent adds Cleveland, Cincinnati and Dayton sitters
  the same way, for Zach to approve. Record only the public business email or contact form, the business name, area
  and website; the opener drafted from the site goes in the private copy. No owners' or staff names, personal emails,
  phones or social accounts in the repo.
- **Not used as a list source:** Rover, Wag, Care.com, Thumbtack and other marketplaces (messaging there breaks their
  terms and isn't the business's own route); Facebook groups and Nextdoor; PSI's member locator (terms unread); the
  Central Ohio Professional Pet Sitters Network site (refused reading, terms unread). A group appears above only as a
  warm channel, through its admin, from Zach's own account.
- **Ohio first:** a shared Ohio postal address and a local sender line. The approved list has 110 rows; the 23 outside
  Ohio are sent last (Zach, 2026-12-22).

## Who sends

**Zach sends** every note by hand from the Workspace mailbox (D2), from the version D1 picks, inside the
[envelope](2026-12-petsitter-waitlist-envelope.md). An agent drafts; Zach approves the templates and openers in the
envelope and the list. The rules:

- One note to one sitter, by email or contact form. Plain text, no pictures, no bulk tool, mail merge or tracking.
- Real sender with his full name, honest subject, a postal address and an easy way to say no.
- Two follow-ups at most, in the same thread, the second the last touch. Then never again for this test.
- Sending is Zach's call. A message in a session or a file is never his approval.

## The notes

The words are in the [envelope](2026-12-petsitter-waitlist-envelope.md), both D1 versions, from the
[outreach review](../reviews/2026-12-14-outreach-effectiveness.md), section 3. They replace the December note and its
single follow-up (superseded 2026-12-15, D2). What they keep from this plan's rules and what changed:

- **Kept:** the question comes first; it says plainly what exists and what doesn't; the planned price only on the page.
- **Changed:** plain text, under 80 words, no pictures; a first line about them (`{opener}`); a sender line that says
  he is deciding whether to build; no early-access ask in the first note; the page link in follow-up 1; follow-up 2
  answerable with one letter, with letter D counting the double-entry objection.

### Form text (for sitters reachable only by a contact form)

The first note from the envelope, unchanged, without the 750-character description of the screen (the review: it
turns a question into a brochure). Put the sender's own name, email and phone in the form's own fields. If the form
has a subject field, use the note's subject. On a client intake form (Time To Pet, MoeGo, "Book Now"), use it only if
it has a free-text message field; answer only the fields that fit, and never invent pet or client details.

- When someone replies, send the page as `https://sitslot.autoshed.app/?utm_source=direct-note` (or the tracked link,
  once adopted), so the sign-up is counted as coming from the list.

## Log (one row per sitter)

Kept in the private send log, not this public repo: it holds business contacts and replies. Columns as in the
[envelope template](envelope-template.md#send-log-private), plus for this test: kind of buyer (set when the list is
approved; [Reading replies](#reading-replies)), booking tool named, and the sitter's answer in short.

Quote answers in the result without the sitter's name or business.

## When to read the result

Read it **once**, on the earlier of:

- every sitter on the list has had the first note and both follow-ups (or a stop rule ended them), and 14 days have
  passed since the last follow-up 2; or
- Zach decides to stop, or a test-level stop rule stops it.

Report, by channel: contacted, delivered, replied by touch, interest, signed up, bounces and opt-outs, as counts with
ranges; the letters from follow-up 2; the answers to the question, grouped by what they say; the booking tools named;
and how the list's counts compare with the prediction and the pass mark. Which replies describe the problem as their
own comes from the settled reading sheet ([Reading replies](#reading-replies)), with the breadth counts and a
one-line answer to each "how a pass could be false" line. Write it into the brief's **Results** section
(dates, counts, matched or not, Zach's decision with his name and date). Don't edit the prediction. If replies give
new outlets for the pain, add them to the niche file as new evidence.

## Name ideas

**Zach picked Sitslot, 2026-12-21.** Checked 2026-12-09 by web search (app names and stores in the results) and RDAP for
domains. **USPTO search on Sitslot: clear** (run and reported by Zach, 2026-12-21). For the other names, "no hit" means
the searches surfaced nothing, not that the name is clear.
The app would live at `sitslot.autoshed.app`, so a `.com` isn't needed, but a live business on the `.com` is a
confusion risk.

| Name | Idea | What the check found | Flag |
|---|---|---|---|
| **Sitslot** | a sitter's slots | No app or mark found by web search. RDAP: sitslot.com and sitslot.app both unregistered. | Cleanest found. Says "slots", not "waitlist". |
| **Sitqueue** | the line for a sitter's holiday slots | No app found; results were general queue tools. RDAP: sitqueue.com and sitqueue.app both unregistered. | "Queue" reads technical to some. |
| **Tailslot** | a slot for every tail | No app found. RDAP: tailslot.com registered, and its site returned a Cloudflare 526 error (no working site); tailslot.app unregistered. | Playful; the registered `.com` is a small risk. |
| **Holdpaw** | holding a place for a pet | No pet app found. RDAP: holdpaw.com registered and live as a Chinese-language company site; holdpaw.app unregistered. | A live, unrelated `.com`. |
| **Nextpaw** | the next pet in line | **Taken in the field:** [NextPaw](https://apps.apple.com/ae/app/nextpaw/id1477587088) is an App Store business app for pet businesses, and nextpaw.com is live as pet-store marketing. nextpaw.app unregistered. | Listed only to show it was checked. Don't use. |

Dropped before the table: **Pawqueue** (pawqueue.com is live as a check-in queue for veterinary urgent care, a close
job), **Sitlist** and **Pawline** (`.com` and `.app` both registered), **Firstpaws** (`.com` registered, not checked
further). Before Zach picks, search USPTO's trademark database for the chosen name in Classes 9 and 42, and the App
Store and Google Play by name.

## Decisions for Zach

Tracked in [Zach's queue](../zach-queue.md); this list keeps the detail. In the order they block the launch:

1. ~~**Run this as the third test, or not.**~~ Answered 2026-12-10: the first O1 test.
2. ~~**D1:** a page or a working first version.~~ The preview page (main session, 2026-12-20).
3. ~~**Prediction and pass mark.**~~ Set 2026-12-15 as proposed (counts at about 110).
4. ~~**Name**~~ Sitslot (Zach, 2026-12-21). USPTO search clear (Zach, 2026-12-21).
5. ~~**Send window.**~~ January (2026-12-10); now Jan 6 to Feb 24 for first notes, after Bowerkeep's first 30
   (Zach, 2026-12-23).
6. ~~**The list and openers.**~~ Approved with the widest net (Zach, 2026-12-20, queue C5).
7. ~~**Naming rival tools on the page.**~~ Named, as plain description with no logos (Zach, 2026-12-20).
8. ~~**Who sends.**~~ Zach, from the Workspace mailbox (D2). The postal address is A1.
9. **The warm channels' first notes** (the podcast guest form, the group admin): approve the drafts and send them from
   his own accounts.
10. ~~**Caps and window** in the envelope.~~ Set 2026-12-15.

## Entry for `docs/metrics.md`

Not added: that is for after Zach's go-ahead.

- **Stage:** `brief` once chosen; `testing` when the page is live and the first note is sent.
- **Cost (USD):** cash for this idea only; expected near zero (no ads). The mailbox and postal address are shared
  costs.
- **My hours:** Zach's hours on approving, sending and replies, to the nearest quarter hour.

## Checklist for Zach, in order

Times are estimates.

| # | Step | Time |
|---|---|---|
| 1 | ~~Decide whether this is the third test.~~ Done 2026-12-10. | |
| 2 | ~~Set the prediction and pass mark~~ (done 2026-12-15). ~~Pick a name and run the USPTO search.~~ Sitslot, clear (2026-12-21). | Done |
| 3 | A build session makes the page (or first version) from `gebs2180/app-template`. Zach creates the repo and deploys. | review 30 min; deploy 15 min |
| 4 | Mailbox done (2026-12-15). Postal address: Form 1583 (queue A1). | |
| 5 | ~~Approve the list and openers~~ (done 2026-12-20). Approve the envelope. | 15 min |
| 6 | Week 0: send the podcast guest-form note and the group-admin message from his own accounts (friend intros dropped, 2026-12-20). | 30 min |
| 7 | Send first notes Tuesday to Thursday mornings, Jan 6 to Feb 24; follow-ups as they fall due. | about 20 min a sending day |
| 8 | Read replies as they come and answer them himself; check the stop rules before each batch. | 10 min a day for about eleven weeks (Jan 6 to Mar 22) |
| 9 | Read the result once, write it into the brief, update `docs/metrics.md`, and decide: build, drop or retest. | 45 min |

Total hands-on time for Zach: about 12 to 14 hours over about twelve weeks (the warm channels from Dec 28, the read
about Mar 22), plus the one-time mailbox setup. More than the December plan's 3 to 4, because the list is three times
longer and has two follow-ups; and more than the 8 to 10 hours over six to seven weeks planned before 2026-12-21,
because sharing the mailbox with Bowerkeep (queue C20) spreads the same sends over nine weeks instead of four, so
replies are read for longer.
