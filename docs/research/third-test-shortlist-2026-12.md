# Third demand test: shortlist, December 2026

Deep checks run 2026-12-09 on the next tier of sourced niches, in the format of the 2026-12-08 checks (laundromats,
professional organizers, landscapers). Each check is a `## Deep check (2026-12-09)` section in the niche's own file.
This file ranks the five and recommends one. Zach picks; this is advice.

## How the five were picked

Every niche file in `docs/research/niches/` without a deep check, ranked by its sourced total:

- **19:** Christmas light installers, the only one left at 19.
- **18:** eleven niches tied: boarding kennels, carpet cleaners, dryer-vent cleaners, limo and chauffeur services, pet
  sitters, piano tuners, quilt shops, tent and event rentals, trash-can cleaning, wedding decor rentals and yarn shops.

None of the eleven fails a hard filter or overlaps Counterlot (card-shop release drawings) or Tallybin (organizers'
client-purchase ledger). The tie was broken by the evidence cap each baseline gave its best gap. A test needs evidence
of at least 4 and evidence plus willingness to pay of at least 8, so the gap with the highest cap is the one most
likely to clear the bar:

| Niche (18) | Best gap's evidence cap in the baseline | Picked |
|---|---|---|
| Pet sitters | 5–6 (holiday capacity and waitlist) | yes |
| Tent and event rentals | 5 (811 and permit status per install) | yes |
| Trash-can cleaning | 4 (route density) | yes |
| Limo and chauffeur | 3–4 (wedding run sheet), 0 new entrants and a sourced count | yes |
| Yarn shops | 3–4, but funded POS covers the gap and no buyer count was readable | no |
| Wedding decor rentals | 3–4 on a gap with 3 new entrants; 2–3 on the others | no |
| Boarding kennels, dryer-vent cleaners, quilt shops, piano tuners | 3 | no |
| Carpet cleaners | 1–3 | no |

Limo was picked over yarn shops because its gap had a buyer count that could be read and no funded tool selling it.

## Ranked

Ranked as the critic would: evidence + willingness to pay, ties broken by ease, then risk. Scores are evidence /
willingness to pay / ease / risk.

| Rank | Niche and gap | Scores | E + W | Verdict | New entrants (24 months) | High case, yearly |
|---|---|---|---|---|---|---|
| 1 | Pet sitters: holiday capacity, waitlist, regulars first | 6 / 5 / 8 / 8 | 11 | **test** | 1, partial | $10,176 |
| 2 | Tent rentals: 811 ticket and permit status per install | 5 / 4 / 7 / 7 | 9 | hold | 0 | $10,080 |
| 3 | Limo: wedding run sheet across vehicles | 3 / 4 / 8 / 7 | 7 | drop | 0 | $11,340 |
| 4 | Trash-can cleaning: route density before the rig | 4 / 2 / 7 / 8 | 6 | hold | 0 | $3,960 |
| 5 | Christmas lights: per-house storage and re-install | 3 / 2 / 8 / 8 | 5 | drop | 2 dated, 3 undated | $19,200 |

### 1. Pet sitters: holiday capacity, waitlist and regulars-first booking (test)

- **Why:** the only gap of the five where buyers are shown asking a vendor for part of the fix. Precise Petcare's
  users ask for per-sitter daily limits and for clients to see open slots. PSI's survey: 53% of members expect to be
  fully booked 2–3 weeks before a holiday, and 85% refer overflow elsewhere. Time To Pet, the largest sitter tool,
  offers a workaround article, and its roadmap shows no waitlist. Waitlists are sold to facilities (Goose, MoeGo,
  Gingr, Revelation Pets), not to in-home sitters.
- **Cheapest test:** a landing page. "Your holiday waitlist: regulars first, cancellations offered in order,
  automatically." It needs a sign-up form asking which booking tool the sitter uses and how they keep the list today.
  The small first version is one form per sitter for clients to request dates, a priority rule (regulars first, then
  time of request) and an email offer when a slot frees. No random draws, so nothing gambling-like and nothing that
  repeats Counterlot's drawing.
- **Timing:** sitters take holiday bookings up to six months ahead and are full right now, so the pain is fresh.
  Easter and summer bookings open next.
- **What would change the verdict:** Time To Pet or Precise Petcare shipping a waitlist; or a page that gets no
  sitter sign-ups through the next booking window. Rover's community Q&A closed on 2026-01-14, so sitters' own threads
  there can't be read; Reddit and sitters' Facebook groups would matter and need Zach's hand skim.
- **Risk to watch:** a stand-alone waitlist sits beside the sitter's main tool, so double entry is the main reason a
  sitter might not pay. Ask about it in outreach.

### 2. Tent rentals: 811 locate ticket and permit status per install (hold)

- **Why it's close:** the best-shown problem of the five. A tent company gave one staff member the job of filing every
  811 request after 40 stakes punctured a water main. A tent division board member wants every site visit treated as
  a survey. The tent association runs a "Call Before You Stake" campaign.
- **Why hold, not test:** GoodEvent, which gives its tent tools away free, says it stores permit requirements by
  jurisdiction and schedules permit lead time. If that's in the free plan, the gap is mostly gone. Checking needs an
  account, so it's Zach's call. The buyer pool is also small: 270 Tent Rental Division members, or about 851 by a
  broader guess.
- **Cheapest test:** a landing page for tent operators: "Every staked install: 811 ticket, expiry, private-line marks
  and permit, checked before the truck leaves." It must record, never advise on what the law requires.
- **What would change the verdict:** GoodEvent's free plan lacking 811 and permit tracking per job moves it to test.
  GoodEvent or another free tool already doing it means drop.

### 3. Limo: wedding run sheet across vehicles (drop)

- **Why:** evidence 3. Operators' pages give run-sheet advice to couples, and the trouble they name is the couple's.
  Limo Anywhere already prints per-vehicle trip sheets. Couples build their own shuttle pages on GitHub.
- **Cheapest test, if reopened:** a landing page for operators with a shared run sheet per wedding.
- **What would change the verdict:** operators, in their own trade outlets, complaining about re-sending wedding
  timelines across drivers.

### 4. Trash-can cleaning: route density before buying the rig (hold)

- **Why:** two operators (both 2021) name density as the pain, but the buyer is usually someone who hasn't started.
  Once they run a route, QuoteIQ sells density zones and maps by pickup day. Willingness to pay is 2. It holds rather
  than drops only because evidence is 4.
- **Cheapest test:** a landing page for would-be operators: "See if your town has a route before you buy the trailer."
- **What would change the verdict:** prospective operators shown paying for a pre-launch kit at a stated price.
  Otherwise expect a drop.

### 5. Christmas lights: per-house storage and re-install records (drop)

- **Why:** evidence 3 (practice only), and the gap is filling. Pinecone labels tubs with each customer's ID, Pin Drop
  records which bin each kit went into, JingleCRM tracks inventory from $30 a month, and LightHawk tracks jobs to
  removal. A custom-software shop now tells installers to buy those rather than build.
- **What would change the verdict:** nothing a scout could find; the lab would be the fifth entrant.

## Recommendation

**Test pet sitters' holiday waitlist third**, with a landing page this month while sitters are turning holiday
requests away. Settle the double-entry question in the first outreach: "When you're full for a holiday, how do you
decide who gets a cancelled slot, and where do you keep the list?" Ten sitters in a week is realistic through their
own websites.

Keep tent rentals as the fallback. If Zach checks GoodEvent's free plan and finds no 811 or permit tracking per job, it
becomes a test. Its off-season (January to March) is the right time to reach tent operators.

Before any pick, the lab's rule of a hand skim of Reddit still applies. The two places that matter most here are
sitters' threads on holiday waitlists and tent installers' threads on locates. Claude can't read either.
