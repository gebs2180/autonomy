---
id: 2026-12-09-petsitter-holiday-waitlist
scout: side session from the Autonomy main session (third-test prep)
niche: pet-sitters
status: shortlisted     # proposed, awaiting Zach; the briefs check has no "proposed" status
filed: 2026-12-09
---

# In-home pet sitters fill up before holidays and have no fair, automatic way to give freed slots to regulars first

## Problem

In-home pet sitters are fully booked weeks before Christmas and Thanksgiving. They turn requests away, try to keep
room for regular clients, and when a booking is cancelled they decide by memory or a note who gets the slot. Their
main software has no waitlist. The cost is lost bookings, regulars who feel passed over, and the sitter's own time
spent on texts and callbacks at the busiest point of the year. No source puts a dollar figure on it.

Built from [`docs/research/niches/pet-sitters.md`](../docs/research/niches/pet-sitters.md), gap 1 and its
`## Deep check (2026-12-09)`, and the ranking in
[`docs/research/third-test-shortlist-2026-12.md`](../docs/research/third-test-shortlist-2026-12.md). Reddit wasn't
read (see `docs/scout-brief.md`). Rover's community Q&A, where sitters discussed this most, closed on 2026-01-14.

## Evidence

Pages read on 2026-12-09, by the deep check or by this session.

| Source | Date | What it shows |
|---|---|---|
| <https://www.petsit.com/pet-sitters-international-releases-2024-pet-sitter-holiday-survey> | 2024-10-17 | PSI survey of over 450 member businesses: 53% "expect to be fully booked" 2–3 weeks before a holiday; 85% refer requests elsewhere. |
| <https://precisepetcare.canny.io/feedback/p/daily-pet-capacity> | 2026-03-04 to 2026-06-13 (comments) | Sitters on a vendor's public board ask for per-sitter daily limits, and for clients to "see like #/# slots are full". |
| <https://www.rnz.co.nz/news/chinese/579059/holiday-pet-care-demand-soars-as-options-dry-up-before-christmas> | 2025-11-17 | A full-time sitter: "I've had to turn down many clients because their dates overlap." |
| <https://help.timetopet.com/en/articles/11571027-best-practices-for-creating-a-waitlist> | 2025-11-12 | The largest sitter tool publishes a workaround (notes and tasks) for when a team is "at full capacity for the holidays". Vendor page. |
| <https://columbusdogwalking.com/faq> | date not shown | A Columbus sitting company gives vacation visits and overnights only to clients on a recurring weekly schedule: regulars first, by rule. |
| <https://www.capitalcitypetsitters.com/> | date not shown | A Columbus sitter: not accepting new dog-sitting clients; new clients get daily visits only, nothing overnight. |
| <https://www.hcpetsit.com/> | date not shown | A Columbus-area cat sitter on spring break and summer: "reservations are filling up". |

**How often does it come up?** PSI's survey puts a share on it (53% full 2–3 weeks out), but no search volume or
thread count was found. Sitters ask a vendor for the capacity half of the job (nine voters on one board post); nobody
was found asking for a waitlist by that word. Of 32 Columbus sitters' own sites read on 2026-12-09, 11 show a
capacity, priority or holiday-reservation rule and 9 more show holiday pricing
([outreach list](../docs/tests/2026-12-petsitter-outreach-list-columbus.md)). That is practice, not a stated pain.

## Who pays

- **Buyer:** an in-home pet sitter, solo or with a small team, who books holiday visits and overnights for repeat
  clients and has more requests than slots.
- **What they pay for it now:** $20–79 a month for their main tool (Time To Pet, Precise Petcare, Pet Sitter Plus),
  none of which sells a waitlist; plus their own time on texts, notes and callbacks. Facilities pay for waitlists
  inside larger plans (Goose, MoeGo, Gingr, Revelation Pets).
- **Price guess:** subscription, $8 a month, an add-on beside the main tool, per the deep check. Nothing shows a
  sitter paying for this job alone, so it is a guess.

## Revenue potential

- **Niche buyers:** 4,000. PSI says "nearly 4,000 pet sitters" were contacted for its 2026 survey
  ([PSI, 2026](https://www.petsit.com/new-pet-sitting-data-highlights-strong-career-outlook)).
- **Share with this problem:** 53%, PSI's share expecting to be fully booked 2–3 weeks before a holiday
  ([PSI, 2024](https://www.petsit.com/pet-sitters-international-releases-2024-pet-sitter-holiday-survey)).
- **App buyers:** 4,000 × 53% = 2,120.
- **Price:** $8 a month.

| Interest | Paying share of app buyers | Paying customers | Monthly revenue | Yearly revenue |
|---|---|---|---|---|
| Minimal | 0.5% | 10 | $80 | $960 |
| Medium | 2% | 42 | $336 | $4,032 |
| High | 5% | 106 | $848 | $10,176 |

A holiday tool is used a few months a year, so some payers would cancel between seasons; the yearly figures assume
they don't.

## What exists today

| Option | What it does | Where it falls short for this buyer |
|---|---|---|
| [Time To Pet](https://www.timetopet.com/pricing) | Scheduling, client requests, keys; $25–79 a month | No waitlist; its help center offers notes and tasks as a workaround. Its public roadmap's "Under consideration" tab shows no waitlist. |
| [Precise Petcare](https://precisepetcare.canny.io/feedback/p/daily-pet-capacity) | Scheduling; a "Daily Pet Capacity" alert shipped 2025-12-09 | Warns when a day is full; no waitlist, no regulars-first order, no offer to the next client. |
| [Goose](https://intercom.help/goose-pet/en/articles/17125350-waitlist), MoeGo, Gingr, Revelation Pets | Waitlists for boarding and daycare | Built for facilities with kennels and rooms, priced in larger plans, not for one sitter's visits. |
| Paper, notes, texts, first come first served | What sitters do now | Nothing offers a freed slot to the next person in order; the sitter does it by hand. |

**Who already builds here:**

- **Free or hobbyist tools:** none found for sitter waitlists. PawVault (repo 2026-04-13) is a waitlist page for a
  planned sitter records app, not a booking waitlist.
- **Funded industry software:** Time To Pet ($25–79), Precise Petcare ($20 and up) and Pet Sitter Plus ($24–30 plus
  staff) cover scheduling; facility tools sell waitlists inside $50–200 plans.

**New entrants:**

- **Count:** 1, partial, since 2024-12: Precise Petcare's "Daily Pet Capacity" alert (shipped 2025-12-09). No
  waitlist. Not filling by the rule.
- **Who built them:** a funded vendor. No sitter-built or individual waitlist found. Goose's waitlist (2026-09-23)
  is for facilities and isn't counted.
- **Searched:** GitHub repos created since 2024-12-01 for "pet sitter waitlist" (1), "pet sitting waitlist" (0),
  "pet sitter holiday" (1), "pet sitter capacity" (0); Product Hunt and Indie Hackers by web search (nothing); "Time
  To Pet alternatives" via Precise Petcare's comparison page (no waitlist); App Store (Petsly, SitSignal, Sittsy, none
  a sitter waitlist); Google Play not searched separately; Precise Petcare's board for "waitlist", "wait list" and
  "holiday"; Rover community (closed). Details in the research file's deep check.

## Smallest test

- **Headline (draft):** "Your holiday waitlist: regulars first, cancellations offered in order, automatically."
- **Page:** what it does (one request page per sitter, a daily limit, regulars first then time of request, an email
  offer to the next client when a slot frees), the planned $8 a month, and a plain note that it isn't built yet. Copy
  is in the test plan.
- **One action:** join the early list with a business email, say which booking tool they use, and answer one
  question: "When you're full for a holiday, how do you decide who gets a cancelled slot, and where do you keep the
  list?"
- **Traffic:** no ads. One-to-one notes to sitters at their public business email or contact form, with no link in
  the first note; the link goes to those who reply. Plan:
  [`docs/tests/2026-12-petsitter-waitlist-test-plan.md`](../docs/tests/2026-12-petsitter-waitlist-test-plan.md).

## Prediction

**Proposed, awaiting Zach.** Not yet set. Once Zach sets it, it is never edited.

- **Signup rate expected:** 10% of sitters contacted join the early list (counted by contact, not by page visitor,
  because there are no ads). About 20% reply at all.
- **Visitors needed:** 30 sitters contacted, about 3 sign-ups at the expected rate. Under 20 contacted, the result
  means nothing.
- **Confidence:** low. The evidence is stronger than Tallybin's, but the notes reach sitters in their busiest weeks,
  a cold note from a stranger draws few replies, and one sitter moves the rate by over 3 points.

## Flags

- [ ] **Trademark:** uses Pokémon names, logos, card images or set art in the product or its marketing.
- [ ] **Rawmark overlap:** touches card grading, pricing or anything Rawmark already does.
- [ ] **Legal or terms of service:** scrapes a site, handles money between users, or depends on a platform's API.
- [x] **Personal data:** stores anything beyond an email address.

- **Trademark (not ticked):** no Pokémon content. Name not chosen; see the test plan's name ideas. The page and note
  name Time To Pet and Precise Petcare only to ask which tool a sitter uses; whether that's fine is Zach's call.
- **Rawmark overlap (not ticked):** none.
- **Legal (not ticked):** no money moves between users. Order is by rule (regulars first, then time of request),
  never by random draw, so nothing is gambling-like or a repeat of Counterlot's drawing. A first version that reads
  from or writes to Time To Pet would depend on its API; the test version doesn't.
- **Personal data:** the app would store sitters' clients' names, emails, requested dates and pets, and send those
  clients email offers. No keys, lockbox or alarm codes in the first version. The landing page itself collects only a
  business email, an optional business name and city, the booking tool, and one free-text answer.

## Critic

Filled in by the critic only.

- No critic run. The deep check (2026-12-09) estimated evidence 6, willingness to pay 5, ease 8, risk 8: a sum of 11,
  over the test bar of 8, with the verdict test. The shortlist ranked it first of five.

## Results

Filled in after the test.

- **Dates run:**
- **Visitors / signups / rate:**
- **Matched prediction?** yes | no, and by how much.
- **Decision (Zach, YYYY-MM-DD):** build | drop | retest.

## More evidence

Added by scout run pilot3 on 2026-12-18. All pages below were read on 2026-12-18. Most are vendor or content-site
pages, so weigh them as marketing; none is a sitter asking for a waitlist.

| Source | Date | What it shows |
|---|---|---|
| <https://www.timetopet.com/blog/product-updates/feature-recap-for-q3-of-2026> | 2026-11-04 | Time To Pet's latest quarterly recap lists no waitlist or capacity feature. The notes-and-tasks workaround is still its answer. Vendor page. |
| <https://precisepetcare.canny.io/feedback?category=new-major-features> | date not shown | Precise Petcare's "Scheduling and Visit Management", in testing for its opt-in Labs: management can "approve the visits you can cover" and leave the rest pending. Partial approval, not a waitlist; no regulars-first order or offer to the next client. Vendor board. |
| <https://anolla.com/en/pet-sitting-software> | date not shown | A general booking platform's pet-sitting page lists an "Automated Waitlist" that notifies customers when a slot frees. The page doesn't say which plan includes it. Vendor marketing. |
| <https://koalendar.com/scheduling-software-for/pet-sitting> | date not shown | A general scheduler's pet-sitting page offers an appointment waitlist "for fully booked times or days" on its paid Business plan (the price text was garbled on the page read). Slot-based; no regulars-first rule. Vendor page. |
| <https://dogwalkercentral.com/resources/pet-sitting-software-for-professional-pet-sitters-and-overnight-care-dog-walker-central> | 2026-05-13 | A sitter-software vendor with a free plan describes holiday requests "added to a waitlist and auto-notified". Its pricing page lists no waitlist, so this may be an illustration rather than a shipped feature. Marketing. |
| <https://petsitterva.com/pet-sitting-booking-automation-holidays/> | 2026-08-14 | A virtual-assistant firm for sitters tells them to build a holiday waitlist, warning "a declined request just disappears", and sells setup. A paid service selling this job, though its own marketing. |
| <https://pawbizworks.com/blog/blog/how-to-build-a-holiday-pet-sitting-coverage-plan> | 2026-11-08 | A content site advises keeping holiday overflow on a separate waitlist with a decision date for each family. Content marketing. |
| <https://globalpetindustry.com/news/pet-sitting-businesses-report-revenue-growth-in-north-america/> | 2026-10-05 | Trade news on PSI's 2026 survey: 46% of respondents use dedicated pet-sitting software. More than half have no main tool for the add-on to sit beside. |

What this adds, without settling it: the largest sitter tool still has no waitlist, and Precise Petcare is testing
partial approval. Two general booking tools now market waitlists on pet-sitting pages and a free-plan sitter tool
describes one; none shows a regulars-first order. That is cheap competition for the word "waitlist" and leaves the
regulars-first rule as the difference. The 46% figure bears on the brief's "add-on beside the main tool" framing
and on the test's question about which booking tool a sitter uses ("none" may be the commonest answer).
