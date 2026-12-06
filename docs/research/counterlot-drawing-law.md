# Counterlot: is a drawing for the right to buy legal?

Background research by a Claude research agent, 2026-12-05, for
[the card-shop drawings brief](../../briefs/2026-12-04-card-shop-release-drawings.md). This isn't legal advice: a
promotions or gaming lawyer confirms it before launch. Points marked *(inference)* are the agent's reasoning, not a
source's.

## Verdict

The free model is very likely lawful in the US: free entry, one entry per verified person, and winners paying the shop's
normal price while losers pay nothing. The best authority holds that a right to buy at face value isn't a prize. Even if
it were, nothing is paid to enter, so at most it's a lawful sweepstakes. The real risks are in three places: shops adding
paid or purchase-linked entry, drawings for products that resell well above retail, and state registration in New York,
Florida and Rhode Island.

## Findings

**Prize, chance and consideration.**
- **Prize:** in *George v. NCAA* (Ind. 2011), a random drawing for the right to buy Final Four tickets at face value
  wasn't an illegal lottery, because winners got nothing worth more than they paid
  ([opinion](https://law.justia.com/cases/indiana/supreme-court/2011/04211101fsj.html),
  [Kelley Drye](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/indiana-supreme-court-rules-ncaa-did-not-violate-lottery-laws)).
  The ruling binds only Indiana. The Seventh Circuit had first held that such a right could be a prize
  ([Winston](https://www.winston.com/print/v2/content/5182/court-finds-handling-fee-may-be-consideration-and-right-to-buy-scarce-tickets.pdf)).
  Booster boxes often resell above retail, so another state could see a prize *(inference)*.
- **Consideration:** the winner's later purchase pays for the goods, not for the chance. Giving an email or phone number
  online is the standard free entry route. Effort counts only when it's substantial
  ([Thompson Coburn](https://www.thompsoncoburn.com/insights/online-free-methods-of-entry-what-sponsors-need-to-know/),
  [Olshan](https://olshanlaw.com/sweepstakes-law-basics)).
- **Ohio:** a promotion "where consideration is not required" is a sweepstakes
  ([R.C. 2915.01](https://codes.ohio.gov/ohio-revised-code/section-2915.01)). Ohio has no sweepstakes registration. Its
  ban on schemes of chance covers anyone who "conducts" one, which includes promoting or sponsoring. A platform that
  enabled paid entry could therefore be exposed itself.

**Variants that would add consideration.**
- **Paid entry, or even a handling fee:** this is consideration. With a chance of winning, it makes an illegal lottery
  unless there's a free entry route.
- **Deposits or card pre-authorization to enter:** risky in most states.
- **Purchase or loyalty membership required to enter, or bonus entries for buyers:** each needs a free alternative
  method of entry (AMOE) with equal odds, the same caps and comparable ease
  ([Kilpatrick](https://ktslaw.com/-/media/2019/advertising-law-guidessweepstakes--skill-contests012019final.pdf)).

**State registration.**
- **New York:** registration and a bond when total prizes exceed $5,000
  ([NY DOS](https://dos.ny.gov/games-chance-registration)).
- **Florida:** filing, a bond or trust account and a $100 fee when total prizes exceed $5,000, with no exemption for
  small retailers
  ([s. 849.094](http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0800-0899/0849/Sections/0849.094.html)).
- **Rhode Island:** retail promotions with announced prizes over $500 must file
  ([s. 11-50-1](https://webserver.rilegislature.gov/Statutes/TITLE11/11-50/11-50-1.htm)).

Whether these thresholds apply to a purchase right is unsettled. If a regulator valued each prize at the box's retail
price, a few boxes would pass Rhode Island's $500 *(inference)*.

**Sponsor and rules.** The shop is the sponsor: it picks the product, sets the price and sells. Counterlot is the
administrator. Each drawing needs official rules that cover:
- no purchase necessary
- dates
- eligibility (age and residency)
- entry limits
- odds
- prize
- how winners are chosen and told
- void jurisdictions
- the sponsor's name and address

Rules can't change mid-drawing ([Olshan](https://olshanlaw.com/sweepstakes-law-basics)).

**Minors.** 18+ is the norm, because minors can't be bound by the rules. COPPA covers collecting personal information
from under-13s, and an age gate must be neutral
([FTC](https://ftc.gov/tips-advice/business-center/guidance/complying-coppa-frequently-asked-questions)).

**Precedents.**
- **Nike SNKRS:** one entry per person, with a verified phone ([Nike](https://www.nike.com/help/a/nike-launch-drawing)).
- **PS5:** "register for an opportunity to purchase" ([PlayStation](https://playstation.com/en-us/ps5/register-to-buy)).
- **Walmart's 2026 Collectibles Drawing:** free entry, and losers aren't charged
  ([Kotaku](https://kotaku.com/pokemon-tcg-scalpers-walmart-lottery-draw-target-30th-anniversary-2000729942)).
- **Enforcement:** none found against free release drawings.

**Ad platforms.**
- **Google Ads:** its gambling policy leaves out prize promotions run by retailers to sell their own goods
  ([policy](https://support.google.com/adspolicy/answer/6018017)).
- **Meta:** it exempts promotions that require a purchase at the usual retail price
  ([policy](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/gambling-games)).
- **Ad wording:** "raffle" or "lottery" may still trip automated review. Say "drawing" or "release draw" instead
  *(inference)*.

**Canada and the UK.**
- **Canada:** chance-based schemes are banned (Criminal Code s. 206). The usual fix is a skill-testing question and no
  purchase necessary. Prize and odds disclosure is required
  ([Competition Act s. 74.06](https://laws-lois.justice.gc.ca/eng/acts/C-34/section-74.06.html)). Get Canadian counsel
  first.
- **UK:** a lottery needs payment to enter, so genuinely free draws are unregulated
  ([Gambling Act 2005, Sch. 2](https://www.legislation.gov.uk/ukpga/2005/19/schedule/2)).

## Guardrails for the product

1. Never take money, deposits or pre-authorizations to enter. Only winners pay, only at pickup, and only the shop's
   normal posted price, with no markup or "drawing fee".
2. If a shop adds purchase or loyalty requirements or bonus entries, put a free entry route with equal odds and caps
   in the same form.
3. An official rules template that names the shop as sponsor and Counterlot as administrator.
4. A neutral age gate: block under-13s and default to 18+.
5. State exclusions that shops can set, defaulting to NY, FL and RI, or a warning when the stated value passes $500
   or $5,000.
6. One entry per verified person, bot controls, and an exportable record of each random draw.
7. Platform terms: the shop is responsible as sponsor and indemnifies Counterlot, and paid entry is banned.
8. Marketing and ads say "drawing" or "release draw", never "raffle" or "lottery".

## Open questions for a lawyer

- Outside Indiana, is a right to buy at retail a prize, especially when resale value is above retail?
- How do the NY, FL and RI thresholds value a purchase right? Is Rhode Island's $500 counted per drawing or in total?
- Could Counterlot be "conducting" a scheme under Ohio R.C. 2915 if a shop misuses it?
- Does a loyalty-membership or in-store verification requirement count as consideration in strict states?
- Is a refundable deposit or card pre-authorization ever safe?
- Can 13–17-year-olds enter with a parent's consent, and what do state teen-privacy laws require?
- Canada: is a skill-testing question needed for a purchase-right drawing? What about Quebec's rules?
