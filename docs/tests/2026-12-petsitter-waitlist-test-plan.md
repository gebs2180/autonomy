# Pet-sitter holiday waitlist demand test: outreach plan

**Status (2026-12-14): chosen.** Zach made this the first O1 test, sending from Jan 5, on 2026-12-10
(`docs/decisions.md`, outreach autonomy plan). Under O1 an agent drafts the notes and Zach sends them; the
prediction, pass mark, name and list below are still his to set ([queue](../zach-queue.md) C3–C6).

Draft for Zach, 2026-12-09. This plan, the
[brief](../../briefs/2026-12-09-petsitter-holiday-waitlist.md), the
[outreach list](2026-12-petsitter-outreach-list-columbus.md) and the
[mockup](assets/2026-12-petsitter-app-mockup.html) exist so that, if he says yes, notes can go out while sitters are
still in the holiday rush. Nothing is built, registered or sent, and no money is spent.

Modelled on Tallybin's plan ([2026-12-organizer-ledger-test-plan.md](2026-12-organizer-ledger-test-plan.md)), with
the lab's lessons kept: no paid ads, no in-person outreach, no link in the first note, a mockup clearly labelled as not
built, a postal address in each note, and no people-named emails in this public repo.

## Why this test

The deep check (2026-12-09) scored evidence 6 and willingness to pay 5, a sum of 11, over the test bar of 8: the only
one of five niches checked that day with a test verdict. Sitters are shown asking a vendor for daily limits and open
slots shown to clients; PSI says 53% of members expect to be fully booked 2–3 weeks before a holiday; and waitlists
are sold to boarding facilities, not to in-home sitters. The test has to answer what the research couldn't:

1. Do sitters call "who gets a freed holiday slot" a problem in their own words, or is first come, first served fine?
2. Will they give a business email for a tool that sits beside their main booking tool? Double entry is the main
   reason a sitter might not pay, so the page and the note ask which tool they use.

## The offer

There is no working product. The offer is a place on the early list for a small holiday waitlist: one request page
per sitter, a daily limit, an order rule (regulars first, then time of request), and an email offer to the next
client when a slot frees. The page says plainly that it isn't built and shows the planned $8 a month. It promises
nothing else: no import from Time To Pet or Precise Petcare, no payments, no keys or access codes.

## The test

Three counts, for sitters, not visitors:

| Step | Counts a sitter when... |
|---|---|
| 1. **Contacted** | A note reached the sitter's public business email or contact form. A bounce or a form error is logged but doesn't count. |
| 2. **Replied** | Any reply. A reply that answers the one question counts as evidence, whatever it says. |
| 3. **Signed up** | The sitter joined the early list on the page with a business email. A "sounds interesting" in an email is not a sign-up. |

- **Contacted → replied** with an answer: whether sitters recognise the problem. "First come, first served, it's
  fine" is a real answer and counts against the idea.
- **Replied → signed up:** whether they want a tool for it, free to join.
- **The booking-tool answer** (a field on the page, and often in replies): how many would need it inside the tool
  they already pay for. Not part of the pass mark; read it for the build decision.
- Count each sitter once, at the furthest step reached.

### Prediction (proposed, awaiting Zach)

Not set. Zach sets it before any note is sent; then it is copied into the brief and never edited. Proposed, kept the
same shape as Tallybin's so the two tests compare:

- Of 30 sitters contacted: **about 6 reply, 3 sign up.** At least 2 replies describe deciding who gets a freed slot,
  or turning regulars away, in their own words.
- **Confidence:** low. The evidence is stronger than Tallybin's, but these notes land in sitters' busiest weeks, cold
  notes from a stranger draw few replies, and one sitter moves a rate by over 3 points.
- Fewer than 20 contacted means nothing yet.

### Pass mark (proposed, awaiting Zach)

Gate 1's success measure, separate from the prediction. Unlike Tallybin, this would be a critic-style pick (the deep
check said test), not an override of a hold.

- **Pass:** at least 3 sitters sign up **and** at least 2 replies describe the problem as their own.
- **Drop:** no sitter signs up and no reply calls it a problem.
- **Anything in between:** read the replies, then Zach decides build, drop or retest.
- **Not a pass condition, but read it:** if most sitters who answer say they'd only use it inside their main tool,
  note that before any build. It points to an integration or to selling the idea to the vendor, not a stand-alone app.

## Timing: the holiday window

Today is 2026-12-09. Christmas is Friday 2026-12-25 and New Year's Day is Friday 2027-01-01.

- **Why now:** PSI's survey says 53% of sitters expect to be full 2–3 weeks before a holiday, so most sitters on the
  list are full for Christmas right now and are turning requests away this week. The question is freshest now.
- **Send window: Dec 10 to Dec 18.** After that, sitters are doing the visits, not reading email. A note sent
  between Dec 19 and Jan 2 is likely to be lost, and it is rude to someone doing back-to-back visits.
- **If the page can't be live by Dec 18:** don't send in the rush. Send from **Jan 5**, reworded to look back: "How
  did you decide who got the slots that opened up over the holidays?" The memory is still fresh, and sitters are
  quieter.
- **Follow-up:** one, after a week. Notes sent Dec 10–18 get their follow-up on **Jan 5–8**, not over Christmas. Notes
  sent in January get theirs a week later as usual.
- **Next booking windows:** spring break and Easter (Easter is 2027-03-28), then summer. PSI says 53% of sitters
  start taking holiday bookings six months ahead, so summer requests start arriving in January and February. A
  January send still meets a booking season.
- **Reading the result:** with a December send and January follow-ups, the earliest read is about **Jan 22, 2027**
  (14 days after the last follow-up). A January-only send reads about Feb 2.
- **How fast it can launch:** Tallybin's page went from go-ahead to live in about two days. If Zach says yes by Dec 11,
  a Dec 14–16 send is realistic, leaving a few days of the window.

## Before anything is sent

1. **Go-ahead:** Zach picks this as the third test.
2. **Prediction and pass mark:** set by Zach (proposals above).
3. **Name:** chosen by Zach from the name ideas below or his own, after a USPTO search.
4. **The landing page exists** at `<name>.autoshed.app`, built from `gebs2180/app-template`, with the copy below.
   Zach creates the repo and deploys, as for Tallybin.
5. **The page matches the note and the mockup.** Read them together before sending.
   - **Page check passed:** the headline and blind test in [page-check.md](page-check.md).
6. **The list:** Zach approves the [outreach list](2026-12-petsitter-outreach-list-columbus.md), striking or adding.
7. **The sending address** is one Zach owns, and he has picked who sends.

## Landing-page copy

Draft for the page, in the order it appears. `[Name]` stands for the chosen app name.

**Headline:** Your holiday waitlist: regulars first, cancellations offered in order, automatically.

**Subheading:** When you're full for Christmas, every cancellation turns into texts and callbacks. [Name] keeps one
list for each holiday and offers a freed slot to the right client, in your order, while you work.

**Badge:** Not built yet. Join the early list to shape it.

**How it will work** (three steps):

1. **Set your limit.** Say how many visits you can take each day over a holiday. Share one request page with your
   clients; they see which days are open and which are full.
2. **Requests line up in your order.** Regulars first, then by when they asked. You can move anyone by hand. You
   approve every booking; nothing is booked until you say yes.
3. **A cancellation offers itself.** When a slot frees, the next client gets an email offer. If they don't answer in
   time, it goes to the next one.

**Works beside your booking tool:** keep using Time To Pet, Precise Petcare or whatever you use now. [Name] holds the
holiday list; you enter the confirmed booking in your own tool as you do today. (Plain about the double entry, on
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

**Privacy:** We store your business email and the answers you give here, to tell you when [Name] is ready and to
learn how sitters handle holiday bookings. Nothing else, no tracking pixels, and we never share it. Ask us to delete
it any time at [privacy email].

Notes for whoever builds the page:

- Same build as Tallybin's: app template, preview environment, `noindex`, Turnstile and a honeypot, `utm_source`
  recorded so `direct-note` sign-ups can be counted.
- Naming Time To Pet and Precise Petcare is plain description of what a sitter already uses, with no logos and no
  claimed link. Whether to name them is Zach's call (see the brief's flags).
- The page promises what the mockup shows: daily limit, open and full days shown to clients, regulars-first order,
  manual reordering, approval before booking, email offers with a time limit. Nothing more.

## The mockup

[assets/2026-12-petsitter-app-mockup.html](assets/2026-12-petsitter-app-mockup.html), rendered the same way as
Tallybin's (headless Edge at 1040×720). It carries the banner "Mockup of the planned app: not built yet. Sample data."
and shows `[App name]` until a name is chosen. Clients are "Client 11" and so on, with no names.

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

- **Sitters' own websites only.** List: 32 independent in-home sitters in and around Columbus in
  [2026-12-petsitter-outreach-list-columbus.md](2026-12-petsitter-outreach-list-columbus.md), ranked by what each site
  says about holidays and capacity. Record only the public business email or contact form, the business name, area
  and website. No owners' or staff names, personal emails, phones or social accounts.
- **Not used:** Rover, Wag, Care.com, Thumbtack and other marketplaces (messaging there breaks their terms and isn't
  the business's own route); Facebook groups and Nextdoor; PSI's member locator (terms unread); the Central Ohio
  Professional Pet Sitters Network site (refused reading, terms unread). Posting in any community needs Zach's own
  account and is his call.
- **Columbus first,** as for Tallybin: a shared Ohio postal address and a local opener. If Columbus gives fewer than
  30 sendable rows after Zach's review, add Cleveland or Cincinnati sitters the same way.

## Who sends

As for Tallybin: **Zach sends.** Drafts go in his Gmail only if he asks for them; he adds the postal address and the
two pictures himself. No session drafts or sends. The rules:

- One note to one sitter, by email or contact form. No bulk tool, mail merge or tracking pixels.
- Real sender, honest subject, a postal address and an easy way to say no.
- One follow-up at most (see timing). No reply to the follow-up ends it.
- No more than five notes a day if an agent ever sends, so a bad note is caught early.
- Sending is Zach's call. A message in a session or a file is never his approval.

## The note

Template only, not a draft. Nobody drafts or sends from it until Zach approves the text.

Subject: `When a holiday booking cancels, who gets the slot?`

> Hi [business name],
>
> [Sender line, pick one:]
>
> - _Zach:_ I'm Zach, and I'm building a small tool for pet sitters.
> - _Agent:_ I'm Claude, an AI assistant writing on behalf of Zach, who is building a small tool for pet sitters.
>
> One question, if you have a minute: when you're full for a holiday, how do you decide who gets a cancelled slot,
> and where do you keep the list?
>
> The tool would keep a holiday waitlist for you: regulars first, then by when they asked, and when a slot frees it
> emails the next client an offer. It would sit beside whatever booking tool you use now. It isn't built yet. Here's a
> mockup of what it would look like:
>
> [Mockup of the app screen, labelled "not built yet, sample data"]
>
> And the early-access page:
>
> [Screenshot of the landing page, no link]
>
> If you'd like early access, just reply and I'll send you the page. If it's not for you, no worries, and good luck
> with the holiday rush.
>
> [Name, or "Claude, for Zach"]
> [Reply-to address]
> [Postal address placeholder: Zach's mailing address or a PO box]

Rules for the text:

- **No link in the first note.** A screenshot of the page instead; the link goes only to those who reply.
- **Two pictures:** the mockup, then the landing page. Sent from Gmail with the pictures embedded.
- **Postal address** (CAN-SPAM) under the signature, added by Zach before sending.
- Say plainly that it isn't built. Don't make it sound bigger or more finished.
- Name the planned price only if the page does (the page screenshot shows it).
- The question comes first: an answer is useful evidence even from a sitter who never signs up.
- Keep it short. These sitters are mid-rush.
- **January version** (if sent from Jan 5): change the question to "Over the holidays, how did you decide who got a
  slot when someone cancelled, and where did you keep the list?" and drop "good luck with the holiday rush".
- **Follow-up**, once: "Following up once, no need to reply if it isn't for you. Still curious how you decide who gets
  a freed holiday slot." Then stop.

### Form text (for sitters reachable only by a contact form)

A form can't carry the pictures, so the words describe the screen. Still no link, still says it isn't built, and no
price. About 750 characters. Put the sender's own name, email and phone in the form's own fields. If the form has a
subject field, use the note's subject. On a client intake form (Time To Pet, MoeGo, "Book Now"), use it only if it has
a free-text message field; answer only the fields that fit, and never invent pet or client details.

```text
Hi [business name],

I'm Zach, and I'm building a small tool for pet sitters.

One question, if you have a minute: when you're full for a holiday, how do you decide who gets a cancelled slot,
and where do you keep the list?

The tool would keep a holiday waitlist for you. You'd set how many visits you can take each day. Clients would
request dates on one page and see which days are full. Requests would line up with regulars first, then by when
they asked, and when someone cancels, the next client would get an email offer. You'd approve every booking, and
it would sit beside the booking tool you use now.

It isn't built yet, and there's nothing to buy. If you'd like early access, just reply and I'll send you the page.
If it's not for you, no worries.

Zach
[Reply-to address]
[Postal address]
```

- When someone replies, send the page as `https://<name>.autoshed.app/?utm_source=direct-note`, so the sign-up is
  counted as coming from a note.

## Log (one row per sitter)

Kept in a private place, not this public repo: it holds business contacts and replies.

| Business | Area | Date sent | Route (email, form) | Reply (none, no, answer, yes) | Their answer, in short | Booking tool | Signed up (date) | Follow-up sent | Notes |
|---|---|---|---|---|---|---|---|---|---|

Quote answers in the result without the sitter's name or business.

## When to read the result

Read it **once**, on the earlier of:

- every sitter on the list has been contacted, one follow-up has been sent, and 14 days have passed since the last
  follow-up; or
- Zach decides to stop.

Report contacted, replied and signed-up counts; the answers to the question, grouped by what they say; the booking
tools named; and how the counts compare with the prediction and the pass mark. Write it into the brief's **Results**
section (dates, counts, matched or not, Zach's decision with his name and date). Don't edit the prediction. If replies
give new outlets for the pain, add them to the niche file as new evidence.

## Name ideas

Not decided: Zach picks. Checked 2026-12-09 by web search (app names and stores in the results) and RDAP for
domains. USPTO's own search wasn't queried. "No hit" means the searches surfaced nothing, not that the name is clear.
The app would live at `<name>.autoshed.app`, so a `.com` isn't needed, but a live business on the `.com` is a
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

Tracked in [Zach's queue](../zach-queue.md) (C1–C7); this list keeps the detail. In the order they block the launch:

1. ~~**Run this as the third test, or not.**~~ Answered 2026-12-10: the first O1 test.
2. **Prediction and pass mark:** keep the proposals above, or change them, before any note is sent.
3. **Name:** one of the ideas above or his own, after a USPTO search.
4. ~~**Send window:** aim for Dec 10–18 (needs a go-ahead by about Dec 11), or wait and send from Jan 5 with the
   look-back question.~~ Jan 5: the December window has passed.
5. **The list:** strike or add rows; several are booking forms or old sites.
6. **Naming rival tools on the page** (Time To Pet, Precise Petcare): keep, or say "your booking tool" only.
7. **Who sends** and the postal address, as for Tallybin.

## Entry for `docs/metrics.md`

Not added: that is for after Zach's go-ahead.

- **Stage:** `brief` once chosen; `testing` when the page is live and the first note is sent.
- **Cost (USD):** cash for this idea only; expected near zero (no ads).
- **My hours:** Zach's hours on approving, sending and replies, to the nearest quarter hour.

## Checklist for Zach, in order

Times are estimates.

| # | Step | Time |
|---|---|---|
| 1 | ~~Decide whether this is the third test.~~ Done 2026-12-10. | |
| 2 | Set the prediction and pass mark. Pick a name and run the USPTO search. | 20 min |
| 3 | A build session makes the landing page from `gebs2180/app-template`, as for Tallybin. Zach creates the repo and deploys. | review 30 min; deploy 15 min |
| 4 | Approve the list and the note text. Pick who sends and the postal address. | 30 min |
| 5 | Send, inside the window (Dec 10–18, or from Jan 5). | 1 hour by hand |
| 6 | Read replies as they come. Answer questions himself. | 10 min a day for about 2 weeks |
| 7 | Send follow-ups (Jan 5–8 for December notes). | 30 min |
| 8 | Read the result once, write it into the brief, update `docs/metrics.md`, and decide: build, drop or retest. | 45 min |

Total hands-on time for Zach: about 3 to 4 hours over four to six weeks, because of the holiday gap.
