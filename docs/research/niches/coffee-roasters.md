# Small coffee roasters: sourced niche score

Baseline pass, 2026-12-07. Web search and web fetch only, no Reddit and no browser. Every quote below was read on the
linked page. Quotes are under 15 words, with roles in place of names. Factors and anchors follow `docs/niches.md`;
caps follow `agents/critic.md`.

## 1. Sourced score

| Factor | Score | Reason | Sources |
|---|---|---|---|
| Builder density | 1 | Artisan (AGPL, 1.3k stars, release v5.0.0 on 2026-11-05) is free for commercial roasters. Roasters write their own Excel and MySQL tools. Two new builders asked a roasting forum for feedback in fall 2026. | [Artisan on GitHub](https://github.com/artisan-roaster-scope/artisan), [Coffee Forums roasters board](https://www.coffeeforums.com/forums/coffee-roasters.20/) |
| Funded software | 2 | Cropster (free tier), RoasterTools, TaroStack ($9.99), Droptime (free tier), effizient and RoastConsole cover green inventory, planning and wholesale. Standing wholesale orders are the one thing vendors say they lack. | [Cropster packages](https://www.cropster.com/packages/), [effizient comparison](https://effizient.io/compare/wholesale-ordering-software-for-coffee-roasters) |
| Buyers pay | 3 | Paid tools run from $9.99 to $99 a month for small roasters, but small roasters on a forum doubt software pays off, and some build their own. | [RoasterTools](https://www.roastertools.com/pricing), [Coffee Forums thread](https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/) |
| Reach | 4 | Coffee Fest runs four US shows in 2027 with a "Roasters Row", and SCA runs World of Coffee in New Orleans. Roasters sell retail online, so most have public websites. | [Coffee Fest](https://www.coffeefest.com/), [SCA](https://sca.coffee/) |
| Risk | 5 | Business data only: green lots, roasts and wholesale accounts. | [RoasterTools](https://www.roastertools.com/pricing) |
| **Total** | **15** | The quick score was 19, so the change is **−4**: builder density (−2), funded software (−1) and pays (−1) all came in lower. | |

## 2. Who already builds here

**Free or hobbyist tools:**

- [Artisan](https://github.com/artisan-roaster-scope/artisan): AGPL-3.0 roast logging and control. Its README says
  "absolutely free to use, also in commercial settings". It has 1.3k stars and 6,301 commits. The artisan.plus
  inventory service is separate and paid ([artisan.plus](https://artisan.plus/) showed no prices to the fetch).
- Typica: a free, open-source roast logger with green inventory, named by its author in the
  [Coffee Forums software thread](https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/).
- [Droptime](https://www.trydroptime.com/): an open-source (AGPL) logger and a "Free forever" plan.
- [Cropster](https://www.cropster.com/packages/): a free Starter plan of 10 roasts a month.
- [RoastConsole](https://www.roastconsole.com/guides/coffee-roasting-software): Pilot is "a free Mac app".
- New builders on the [roasters board](https://www.coffeeforums.com/forums/coffee-roasters.20/): "Would you actually
  use a web-based version of Artisan?" (2026-09-19, 0 replies, 881 views) and a free roast-tracking app (2026-10-15,
  0 replies).

**Funded industry software** (prices read from pricing pages; comparison-page prices are marked):

| Product | Price | Fit |
|---|---|---|
| [Cropster](https://www.cropster.com/packages/) | Starter free; Core from €99; Scale from €280; Advanced from €999 a month; volume charges after 250 kg | Roast profiles, green inventory (Core), production plans from orders (Scale) |
| [RoasterTools](https://www.roastertools.com/pricing) | Essentials $99 a month (1,000 lb, then $0.10/lb); Organize $199; Automate $499 | Green inventory, production planning, B2B wholesale portal, invoices; recurring orders in beta |
| [Droptime](https://www.trydroptime.com/) | Free; Roastery $149; Roastery Pro $349 a month | Green inventory with run-out forecasts; wholesale portal "in build" |
| [TaroStack](https://www.tarostack.com/articles/coffee-roaster-inventory-software) | Starter $9.99; Growth $39 a month (from its own comparison) | Green inventory, lots, blends; no wholesale portal |
| [effizient](https://effizient.io/compare/wholesale-ordering-software-for-coffee-roasters) | From $153 a month (from its own comparison) | Wholesale portal and invoicing; "We do not do standing orders" |

## 3. Top 3 candidate gaps

### Gap 1: turning the week's orders into a roast plan and green-coffee needs

**Problem:** small roasters total up retail and wholesale orders by hand to decide what to roast and how much green
coffee to buy.

**Evidence:**

- A roaster using QuickBooks: "I couldn't find any. That's why I wrote my own Excel macros"
  ([Coffee Forums](https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/)).
- A wholesale roastery owner looking for one tool: "It seems a lot of things to put together…"
  ([Barista Hustle forum, 2017](https://baristahustle.discourse.group/t/roastery-sales-management-tool-software/1433)).
- A roaster in the same Coffee Forums thread: "paper and spreadsheets were no longer a great fit".

There are two forums with operators and one ask for a tool, but the posts are old (2017 to 2022). Critic evidence: 5.

**What they use today:** Excel macros on QuickBooks exports, home-built databases, and RoasterTools, Cropster Scale or
TaroStack Growth.

**Willingness to pay:** TaroStack offers planning at $39 a month and RoasterTools at $99. A small roaster in the
thread warned that "the software will cost you time and money, not save any." Several paid tools are built for this
job, so the critic's band is 3–4 for a new entrant.

### Gap 2: green inventory for roasters who keep their books in QuickBooks

**Problem:** QuickBooks doesn't track green coffee as it turns into roasted coffee, so roasters keep a second
spreadsheet.

**Evidence:**

- A roasting business on Intuit's forum: "We've already decided to not to use the inventory tracking feature on QBO"
  ([QuickBooks community, 2021](https://quickbooks.intuit.com/community/reports-and-accounting-32/coffee-roasting-inputing-inventory-raw-materials-113620)).
- The same poster's workaround: "to do this manually on a separate spreadsheet".
- A roaster on Coffee Forums in 2024 runs "custom Excel formulas and a basic database tool"
  ([page 2](https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/page-2)).

There are two forums, operators, and workarounds. Nobody asks to pay. Critic evidence: 4–5.

**What they use today:** spreadsheets. Paid tools (TaroStack $9.99, Cropster Core €99) cover the job, and Stocksmith and
Craftybase offer free templates (seen in search only, not read).

**Willingness to pay:** low. TaroStack's $9.99 plan sits right on this job. Critic band: 2–3.

### Gap 3: standing wholesale orders for café accounts

**Problem:** cafés want the same coffee delivered on a fixed day, and the wholesale tools either don't support standing
orders or have them in beta.

**Evidence:** only vendors say so. effizient says "We do not do standing orders", and RoasterTools lists recurring
orders as beta from its $499 plan
([effizient](https://effizient.io/compare/wholesale-ordering-software-for-coffee-roasters),
[RoasterTools](https://www.roastertools.com/pricing)). No roaster in this pass described it as a pain, so the critic
caps evidence at 3. The quick score's gap (green inventory against wholesale order plans) is covered by gaps 1 and 2.

**What they use today:** email and phone orders, Shopify B2B, and RoasterTools' portal with one-off orders.

**Willingness to pay:** roasters with wholesale accounts already pay $99–199 for RoasterTools, so a standing-order
add-on could sell at $20–40 a month. But no evidence shows the demand. Critic band: 3.

## 4. Source log

| URL | Type | Evidence | Refused |
|---|---|---|---|
| https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/ | forum | yes | no |
| https://portal.roastpath.com/forums/topic/online-inventory-management | forum | no | yes (bot check) |
| https://baristahustle.discourse.group/t/roastery-sales-management-tool-software/1433 | forum | yes | no |
| https://www.home-barista.com/roasting/green-bean-inventory-excel-file-to-share-t42784.html | forum | no | yes (403) |
| https://www.baristaexchange.com/forum/topics/quickbooks-for-coffee-roasters?groupUrl=roasters | forum | no | yes (404) |
| https://www.home-barista.com/roasting/greens-inventory-tracking-t38424-10.html | forum | no | yes (403) |
| https://www.cropster.com/pricing/ | vendor page | no | yes (404) |
| https://www.cropster.com/ | vendor page | yes | no |
| https://www.cropster.com/packages/ | vendor page | yes | no |
| https://www.roastertools.com/pricing | vendor page | yes | no |
| https://artisan-scope.org/about/ | other (open-source project) | no | redirect page to another host, not read |
| https://artisan.plus/ | vendor page | no (no text rendered) | no |
| https://www.roastconsole.com/guides/coffee-roasting-software | vendor page | yes | no |
| https://www.tarostack.com/articles/coffee-roaster-inventory-software | vendor page | yes | no |
| https://effizient.io/compare/wholesale-ordering-software-for-coffee-roasters | vendor page | yes | no |
| https://www.trydroptime.com/ | vendor page | yes | no |
| https://www.coffeeforums.com/threads/what-software-do-you-use-to-manage-your-coffee-roasting-business.16278/page-2 | forum | yes | no |
| https://quickbooks.intuit.com/community/reports-and-accounting-32/coffee-roasting-inputing-inventory-raw-materials-113620 | forum (vendor community) | yes | no |
| https://www.excelforum.com/excel-formulas-and-functions/1395384-coffee-bean-inventory-and-roasting-tracker.html | forum | no | yes (403) |
| https://crg.coffee/ | association | yes | no |
| https://sca.coffee/ | association | yes | no |
| https://www.coffeefest.com/ | other (trade show) | yes | no |
| https://www.roastlocal.com/blog/we-mapped-every-indie-roaster-pnw | other (directory) | no | yes (429) |
| https://coffeeplusthree.com/how-many-coffee-roasters-are-there-in-the-us/ | blog | yes (low-confidence count) | no |
| https://github.com/artisan-roaster-scope/artisan | other (open-source repo) | yes | no |
| https://www.coffeeforums.com/forums/coffee-roasters.20/ | forum | yes | no |
| https://www.coffeeforums.com/threads/would-you-actually-use-a-web-based-version-of-artisan-im-building-one-and-need-honest-feedback.24402/ | forum | yes (builder activity) | no |

**Totals:** 27 URLs; 18 gave evidence, 1 loaded without evidence, 8 refused, failed or redirected away. By type: 11
forums, 9 vendor pages, 4 other (open-source project and repo, trade show, directory), 2 associations, 1 blog.

**Bias note:** the forum posts are mostly 2017–2022, with a few from 2024 and 2026. Home-Barista and RoastPATH, where
small roasters talk inventory, refused automated reading.

## 5. Reach notes

- **Count:** no registry exists. A consumer blog estimates over 1,500 US roasters and admits there is "no centralized
  database" ([CoffeePlusThree](https://coffeeplusthree.com/how-many-coffee-roasters-are-there-in-the-us/)). Treat it
  as low confidence.
- **Coffee Fest 2027:** New York (March 7–9, Javits Center), Chicago (June 11–12, Navy Pier), Pasadena (August 20–21)
  and Seattle (November 12–13), with a "Roasters Row" ([Coffee Fest](https://www.coffeefest.com/)).
- **SCA:** World of Coffee New Orleans, April 9–11, 2027, with the World Coffee Roasting Championship, and a member
  directory behind a login ([SCA](https://sca.coffee/)). The Coffee Roasters Guild is SCA's roaster community
  ([CRG](https://crg.coffee/)).
- **Forums:** the Coffee Forums roasters board has 105 pages of threads
  ([board](https://www.coffeeforums.com/forums/coffee-roasters.20/)).
- **Ten in a week?** Yes. Roasters sell online, list wholesale contact pages, and cluster in cities. But builders and
  vendors already court them, and two builders' feedback posts in 2026 drew no replies.
