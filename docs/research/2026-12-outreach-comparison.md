# Outreach comparison: Autoshed, 2026 practice and seven public repos

Research session, 2026-12-21, asked for by Zach through the main session ("more research into autonomous outreach
best practices and more scans of public GitHub repos"). Research only: no envelope, plan, template or code changed,
nothing signed up for and nothing sent. Everything under [What to adopt](#what-to-adopt) is a proposal until the main
session or Zach takes it up. Sibling reports: [demand side](2026-12-demand-side-comparison.md),
[build and review](2026-12-build-review-comparison.md), [factory](2026-12-factory-comparison.md); the
[outreach review](../reviews/2026-12-14-outreach-effectiveness.md) of 2026-12-14 already covered sender identity,
content, the benchmarks and the first warm-up plan, and is not repeated here.

## Summary

Autoshed's outreach is already at or ahead of 2026 practice on everything that decides whether a cold note lands:
the mailbox cap (15 first notes and 30 sends a day) sits at the ceiling the sending-tool vendors themselves give, the
three touches at +3 and +8 business days are at the conservative end of their advice, and the no-tracking,
plain-text, no-link-first rules match the strictest of the seven repos read. The gaps are in what happens around a
send, not in the note. **The three most valuable changes before the Jan 4 and Jan 5 sends:** (1) **write down how
auto-replies, out-of-office notices and referrals are handled** (today the stop rule says "any reply", the Worker
labels them `auto_reply`, and no doc says whether the follow-ups go on or whether "please write to my partner" is a
contact we may write to); (2) **check every list address's domain for a mail server before its batch**, a free DNS
lookup, because the O2 gate needs bounces under 3% while the review expected 3 to 8% from addresses read off small
sites; and (3) **make the mailbox cap count every test and put follow-ups due first**: Tallybin has no envelope yet
although its plan requires one, the warm-up week's 5 a day must include any Tallybin sends, and by this report's
count Tue Jan 19 has 35 sends due against the 30 cap, where today's rule would push follow-ups, not first notes.

### Before the first send

Findings that affect the Jan 4, Jan 5 or Jan 26 sends. Each is an adopt-table row.

| Row | Affects | Finding |
|---|---|---|
| [N1](#what-to-adopt) | Jan 5 and later | No rule for auto-replies, out-of-office notices or referrals. The template's contact stop rule is "any reply" (`docs/tests/envelope-template.md`, Stop rules); the Worker files these as `auto_reply` (`workers/outreach-replies/src/triage.ts:7-8`); nothing says whether follow-ups continue or whether a referred address may be written to |
| [N2](#what-to-adopt) | Jan 5 and later | No check that a list address's domain accepts mail. Hard bounces count against the mailbox and against the O2 gate's "bounce rate under 3%" (`docs/outreach-autonomy.md`, Stages) |
| [N3](#what-to-adopt) | Tallybin's first send, Jan 5 to 7 | Tallybin's envelope isn't written, though its test plan requires one (`docs/tests/2026-12-organizer-ledger-test-plan.md:172`). The warm-up week's "5 first notes a day" is in the pet-sitter envelope only; under the per-mailbox cap (`docs/decisions.md`, "One mailbox cap across tests") any Tallybin first note that week counts inside those 5 |
| [N4](#what-to-adopt) | Jan 19, and the cleaners' Jan 26 to Feb 24 window | When the cap binds, the envelopes hold back follow-ups, not first notes ("a follow-up that would push a day over its cap waits"), which stretches the +3/+8 cadence the reading depends on. The pet-sitter schedule also doesn't say whether Martin Luther King Jr. Day (Mon Jan 18) counts as a business day; the cleaners' schedule skips Presidents' Day |
| [N5](#what-to-adopt) | Jan 26 (cleaners) | The Worker's opt-out rules match `remove` anywhere in the reply (`triage.ts:44`). A carpet cleaner writing "I photograph spots before I remove them" is labelled an opt-out and suppressed for every test. A reply that quotes our note with none of the four quote markers would match the footer's own "no thanks" the same way |
| [N6](#what-to-adopt) | Jan 5 and later | Contact forms: no source settles whether CAN-SPAM reaches a message typed into a site's form. A form on a site that says "no solicitations" should be skipped, and a form behind a captcha is sent by Zach or not at all |
| [N7](#what-to-adopt) | Jan 5 | The seed test (`docs/tests/outreach-o1-setup-checklist.md`, step 10) waits on the postal address (queue A1). Without it there is no placement check before the first send |

## What was read, and how claims were checked

Stars and last-push dates were read from the GitHub API on 2026-12-21. Citations to their files are `path:line` at
the commits below. Their code and docs were read as data; nothing was cloned into this repo, installed or run.

| Source | Short name | Commit | Stars | Last push | License | Kind | How it was read |
|---|---|---|---|---|---|---|---|
| `ethanplusai/sellbird` | **Sellbird** | `b9787e4` | 12,034 | 2026-12-19 | AGPL-3.0 | AI SDR: drafts, sends, answers | Sender, reply handler, pre-send gate, config, send window, agent policy, mail providers |
| `warmbly/warmbly` | **Warmbly** | `72a6eb5` | 1,270 | 2026-12-20 | Apache-2.0 | Warm-up network and campaign sender | Warm-up engagement, reply and bounce classifiers, the agent's send tools, three migrations |
| `Kandid-ai/AgentSDR` | **AgentSDR** | `648a76f` | 142 | 2026-12-17 | MIT | Sequencer with an LLM reply classifier | Scheduler, working hours, render, Gmail, reply bridge, suppression, CRM handlers, out-of-office |
| `andersmyrmel/cold-cli` | **cold-cli** | `1ecf51b` | 25 | 2026-11-06 | MIT | Agent-driven sequencer on Google Workspace | Scheduler, tick, reply, send, pre-send check, schema |
| `eracle/OpenOutSend` | **OpenOutSend** | `5baed06` | 25 | 2026-12-15 | Apache-2.0 | LLM drafts and sends, measured ramp | Delivery policy, warmth, classify, sender, sending window, send pass |
| `reply-team/jason-ai` | **Jason** | `e974065` | 238 | 2026-12-20 | MIT | AI SDR runtime over Reply.io | Operation contracts, operation catalog, opt-out, send and schedule modules |
| `pypesdev/inbox-warmer` | **inbox-warmer** | `71aa21b` | 5 | 2026-05-03 | MIT | Minimal warm-up, for contrast | Seed pool, OAuth scopes, schema |
| `gebs2180/autonomy` | — | `a1e9ab3` | — | — | — | — | The docs the brief named, the reply Worker's triage, store and digest, the DNS Terraform |

**How the repos were chosen.** Thirty GitHub searches (AI SDR, cold email agent, email warm-up, reply classifier,
inbox placement, sequencer, and the topics `cold-email`, `ai-sdr` and `email-warmup`), sorted by stars and read for
2025 to 2026 activity and real code. Skipped: a near-copy of Sellbird's file tree; a LinkedIn-first tool (its email
half, OpenOutSend, was read instead); thin wrappers around paid services; and prompt-only skill repos with no
enforcement code. No active stand-alone classifier for sales replies turned up; the best classifiers sit inside
Sellbird, Warmbly and AgentSDR.

**How web claims were checked.** Provider and regulator pages were fetched and the claim found on the page, unless a
row says "search result only". Vendor figures come from companies that sell sending tools; they are cited as what
those vendors advise, not as independent findings. The key repo citations below (the follow-up order, the opt-out
check, out-of-office restore, the delivery policy, warm-up engagement, the opt-out contract, the bounce kill switch,
the pre-send gate and the do-not-contact override) were re-read at their lines by this session.

## 1. Deliverability

### Authentication and the bulk-sender rules

| Practice | Source | Autoshed |
|---|---|---|
| All senders: SPF or DKIM, valid forward and reverse DNS, TLS, spam rate below 0.3% | [Google sender guidelines](https://support.google.com/a/answer/81126); [Yahoo Sender Hub](https://senders.yahooinc.com/best-practices/) | **Matches.** SPF `include:_spf.google.com`, Google DKIM on the subdomain, Google's own servers for DNS and TLS (`infra/outreach-dns/main.tf:37-70`) |
| Bulk senders (about 5,000 a day to personal Gmail; the same line at Outlook.com): SPF and DKIM and DMARC aligned, one-click unsubscribe, a visible unsubscribe link | Google, above; [Google sender FAQ](https://support.google.com/a/answer/14229414); [Microsoft, April 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730) | **Not required, and mostly met anyway.** At 30 a day the lab is about 0.6% of the line. DMARC exists at `p=none`, moving to quarantine after two clean weeks (checklist, step 11) |
| The 5,000 count is per primary domain: subdomains add up, and a sender over it once is a bulk sender for good | [Google sender FAQ](https://support.google.com/a/answer/14229414) | **Worth knowing, no action.** The apps' own mail through Resend also counts toward `autoshed.app`. Nowhere near the line |
| Gmail has rejected non-compliant traffic since November 2025, faster for new domains | [Google sender FAQ](https://support.google.com/a/answer/14229414) | Applies to traffic that fails the all-sender rules, which the lab meets |
| One-click unsubscribe (RFC 8058) only for bulk marketing mail; a `mailto:` List-Unsubscribe is optional below that | Google sender FAQ, above | **Matches.** The checklist already says a header can't be set from the Gmail screen and isn't required at this volume; add it when an agent sends through an API (`outreach-o1-setup-checklist.md:334`). Note cold-cli's mistake: a `mailto:` header with `List-Unsubscribe-Post: One-Click`, which RFC 8058 doesn't allow (`internal/send.go:75-79`) |

### Workspace limits and Google's own policies

- **Sending limits are not the constraint.** 2,000 messages a day per user; 500 messages and 500 unique external
  recipients a day for a trial account (page updated 2026-12-17,
  [Workspace sending limits](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace)).
  The lab's 30 is 1.5% of the paid limit.
- **The policy risk is complaints, not volume.** Google's Workspace Acceptable Use Policy bars "unsolicited mass
  email" (last modified 2026-10-12, [AUP](https://workspace.google.com/terms/use_policy/)); the Gmail Program
  Policies bar unsolicited commercial email and breaking CAN-SPAM, and let Google suspend the user or the whole
  domain (updated 2026-10-20, [Program Policies](https://support.google.com/mail/answer/16734397);
  [Spam and abuse policy](https://knowledge.workspace.google.com/admin/gmail/spam-and-abuse-policy-in-gmail)).
  Google's guidelines go further and advise sending only to people who opted in
  ([81126](https://support.google.com/a/answer/81126)). One-to-one notes written for each business, at 15 a day,
  are the defensible reading of "mass"; spam reports are what would change that.
- **Spam reports are mostly invisible at this size.** Google wants spam rates under 0.1% and never 0.3%
  ([81126](https://support.google.com/a/answer/81126)), but Postmaster Tools may show nothing on low-volume days
  and its feedback loop needs "a minimum number of spam reports"
  ([Postmaster dashboards](https://support.google.com/mail/answer/14668346)). The Worker can't see them either
  (`workers/outreach-replies/src/digest.ts:236`). So the template's "2 complaints" stop rule fires only on written
  complaints; a mid-test seed re-check (row L1) is the cheap proxy for a quiet slide into spam.

### Warm-up and the mailbox cap

| Source | New mailbox | Ceiling |
|---|---|---|
| Google | "Start with a low sending volume to engaged users, and slowly increase"; no schedule ([81126](https://support.google.com/a/answer/81126)) | — |
| Smartlead (vendor) | No cold mail in the first 14 days; then about 15 a day; 20 to 25 in month two ([FAQ](https://www.smartlead.ai/faq/daily-sending-limits)) | "25-30 cold emails per mailbox per day at most" |
| lemlist (vendor) | 14 days of warm-up only, then 10 to 15 a day, plus 5 a week ([help](https://help.lemlist.com/en/articles/4508367)) | 25 to 30 |
| Instantly (vendor) | Warm 4 to 6 weeks before campaigns ([guide, 2026-07-23](https://instantly.ai/blog/cold-email-sequence-best-practices/)) | "Max 30 emails per inbox" |
| **Autoshed** | Mailbox live 2026-12-15, genuine conversations until Jan 4, then 5 first notes a day Jan 5 to 7 (`outreach-o1-setup-checklist.md`, step 11) | **15 first notes and 30 sends a day per mailbox** (`decisions.md`, 2026-12-21) |

**The cap: matches, at the ceiling.** 30 sends a day is exactly the vendors' upper bound for one mailbox, and their
numbers are for automated campaigns; one-to-one notes written by hand earn more replies, which is the signal those
ceilings protect. Counting follow-ups inside the 30, as the envelopes do, is stricter than lemlist's and Smartlead's
first-touch framing.

**The ramp: a little steeper than the vendors', and only on first notes.** By this report's count of the pet-sitter
schedule (`docs/tests/2026-12-petsitter-waitlist-envelope.md`, "The schedule at these caps"), total sends run about
5 to 10 a day in the week of Jan 5, up to about 20 in the week of Jan 12, and hit the 30 cap from Tue Jan 19 (15
first notes, 15 follow-up 1s for Jan 14's batch and 5 follow-up 2s for Jan 7's: 35 due). lemlist's +5 a week would
reach 25 to 30 only in the fourth or fifth week. The mailbox is 21 days old on Jan 5, past the 14-day floor two
vendors give, so this is a small gap, not a blocker. What matters more is that the warm-up limit is written for
first notes in one envelope, not for total sends across the mailbox (row N3).

**Automated warm-up networks: never.** A vendor reports Google "flat out told us to shut down our warmup system or
we'd lose our Gmail API access" ([GMass](https://www.gmass.co/blog/warmup/)), and another says Google disallowed
fully automated warm-up in 2023 ([Woodpecker](https://woodpecker.co/academy/lesson/cold-email-warmup-infrastructure/));
no Google page names warm-up, so this rests on vendor reports. Warmbly's code shows what such a network does: its
pool rescues warm-up mail from spam, marks it read and important, and for senders backing a live campaign does so
100% of the time with a boosted reply rate, because that campaign's "cold mail draws few replies"
(`internal/app/consumer/warmup_engagement.go:50-79`, `103-138`). That is manufactured engagement. The lab's warm-up
of genuine conversations is the right one.

### Links, tracking and plain text

No independent controlled study was found; the evidence is practitioner agreement
([Hunter, 2026-11-24](https://hunter.io/cold-email-guide/email-tracking); Instantly on tracking pixels, search
result only). Every repo read that has a campaign sender ships with open and click tracking off or absent (Warmbly's
defaults are false, `internal/infrastructure/db/migrations/000001_baseline.up.sql:575-576`; none found in Sellbird,
AgentSDR or cold-cli), and Sellbird's pre-send gate refuses HTML and more than one link
(`sellbird/gate.py:225-240`). Apple Mail Privacy Protection loads images in the background, so opens are meaningless
anyway (Apple support, search result only). **Autoshed matches or beats all of it:** plain text, no tracking ever,
no link in the first note, one link on the sending domain's family in follow-up 1.

### List hygiene

Vendors put a healthy cold bounce rate under 2% and many tools pause at 5% (search results only, e.g.
[ZeroBounce on role addresses](https://www.zerobounce.net/role-based-emails)). The lab's test stop is bounces over 5%
of first notes (template, Stop rules), and the digest computes it per test, over that test's own first notes
(`digest.ts:109`, `228`). That beats Sellbird, whose bounce kill switch divides by every email the install has ever
sent despite a config comment promising a trailing window (`sellbird/agents/handler.py:1369-1378`,
`sellbird/config.py:289-291`), so an old install dilutes a sudden spike. **Where we fall short:** nothing checks an
address before it is sent to, and the O2 gate wants under 3%. A domain with no MX record is a certain bounce and is
visible to a DNS lookup that needs no account (row N2). Role addresses (`info@`) bounce and complain more in general,
but for owner-run businesses they are often the owner's own inbox; the list rules already allow them where they are
the listed contact.

## 2. Compliance

| Rule | Source | Autoshed |
|---|---|---|
| CAN-SPAM covers business-to-business mail: "no exception for business-to-business email" | [FTC compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) | **Matches.** The plan treats every note as covered |
| Truthful headers and subject; a valid postal address, which may be a private mailbox at a USPS-registered commercial mail receiving agency | FTC guide, above | **Matches**, once A1 is done: Form 1583 is the CMRA authorization. Until then no note can go (N7) |
| Opt-out honoured within 10 business days; the mechanism works for at least 30 days after the send; a reply is an acceptable mechanism; no fee or extra information asked | FTC guide, above | **Beats it.** "Reply 'no thanks'", honoured at once; the Worker suppresses on the reply (`src/store.ts:67-82`) |
| Penalty up to $53,088 per email | FTC guide, above; a 2026 Federal Register notice says no 2026 adjustment (search result only) | — |
| A message is commercial if its primary purpose is to promote a product; a link to a commercial site doesn't by itself make it commercial | FTC guide; [15 U.S.C. 7702(2)](https://www.law.cornell.edu/uscode/text/15/7702) | The first notes ask a question and say "there's nothing to buy", arguably not commercial; follow-up 1's page link with an early-access list (and Beforecard's price click) may tip it. The footer complies either way, so the question doesn't need settling |
| An "electronic mail message" is "a message sent to a unique electronic mail address" | [15 U.S.C. 7702(6)](https://www.law.cornell.edu/uscode/text/15/7702) | No source found on whether a contact form is covered. The lab sends the same footer and opt-out through forms, which is the safe choice. Outside CAN-SPAM, a site's own "no solicitations" terms and captchas remain (row N6) |
| State law: CAN-SPAM preempts state commercial-email statutes except where they bar falsity or deception | [15 U.S.C. 7707(b)](https://www.law.cornell.edu/uscode/text/15/7707) | — |
| Ohio: name, address and a no-cost opt-out on email advertisements; forged headers are forgery | [Ohio Rev. Code 2307.64](https://codes.ohio.gov/ohio-revised-code/section-2307.64) | **Matches.** Its disclosure parts are largely preempted; the footer meets them anyway |
| Michigan's Children's Protection Registry bars mail to registered addresses only when it advertises products minors can't buy | [MCL 752.1065](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-752-1065) | **Doesn't apply** to sitter, cleaner or organizer software |
| Indiana, Pennsylvania, West Virginia have commercial-email laws, largely preempted; Kentucky has none on Cornell's table | [Cornell LII table](https://www.law.cornell.edu/wex/inbox/anti-spam_state_laws_table); statute pages search result only | Truthful headers, an honest subject and a working opt-out cover what survives |

Legal is Zach's (`AGENTS.md`). Nothing here needs a new legal decision before the first send except row N6, which
narrows what forms are used, and the footer wording he already confirms before O1.

## 3. Follow-up cadence

| Source | Steps | Spacing |
|---|---|---|
| Belkins, 7.5 million emails in 2025 ([updated 2026-06-26](https://belkins.io/blog/sales-follow-up-statistics)) | "Sweet spot" 3 to 5; steps 2 to 6 bring 58.6% of replies | Not given |
| Instantly ([2026-07-23](https://instantly.ai/blog/cold-email-sequence-best-practices/)) | 4 to 7 | Steps 1 to 3 three to five days apart; later steps 7 to 14 days |
| Sellbird default | First note and follow-ups at +3, then +4 days (`sellbird/agents/writer.py:100-102`) | — |
| **Autoshed** | **3** (first note and two follow-ups) | **+3 business days, then +5 more** |

**Matches, at the conservative end.** Three touches is the low end of Belkins' range, and the spacing sits inside
Instantly's early-step advice. The two sources disagree on where replies come from (Belkins says most come after
step 1; Instantly says 58% come from step 1), and no source with numbers was found on complaints rising with more
touches. With owner-run businesses and a spam-report budget of roughly zero, adding a fourth touch isn't supported by
anything found; revisit only with the lab's own reply-by-touch counts (the send log's `touch` column).

**Where the envelope falls short is ordering, not spacing.** Sellbird refuses to send step N until step N-1 has
actually gone out, and cancels it if that step never will, because "a late 'Approve all' sent the whole sequence in
one go" (`sellbird/agents/sender.py:761-780`). AgentSDR counts follow-ups inside the same daily limit and puts a
follow-up ahead of new cold mail (`src/lib/outreach/scheduler.ts:130-141`). The envelopes do the opposite when the
cap binds: the follow-up waits. Since the reading compares replies by touch, follow-ups that drift by days blur that
(row N4).

## 4. Reply handling and classification

### What the lab does

The reply Worker labels each message by rules, first match wins: DMARC report, bounce, auto-reply, opt-out, reply
(`src/triage.ts:1-15`, `51-57`). Opt-out phrases are matched only in the new text, after quoted history is cut at
four kinds of marker (`triage.ts:79-111`). A verified opt-out suppresses the sender and a bounce suppresses the failed
recipient (`src/store.ts:30-31`, `67-82`). Replies are answered by Zach; more than 5 waiting, or any unanswered for 2
business days, pauses new first notes (template, Stop rules). Marking for the result happens once, by two blind
readers (`docs/templates/reading-replies.md`).

### What practice and the repos add

| Topic | Practice and repos | Autoshed |
|---|---|---|
| Rules first, cheapest first; an opt-out found by rules always stands | Warmbly: headers, then lexicon, then an optional model, and a lexicon opt-out always stands (`internal/app/replyclassify/classifier.go:5-19`); cold-cli the same order, rules only (`internal/reply.go:377-389`) | **Matches** |
| Opt-out matched only in the reply's own text, because the quoted note carries the sender's opt-out line | Warmbly says exactly this in code (`replyclassify/lexicon.go:248-259`) | **Matches** (`triage.ts:13-14`). Sellbird goes one step further: it also drops any line that repeats its own sent email (`sellbird/agents/handler.py:857-866`), which catches quotes with no marker (row N5) |
| Auto-reply detection from `Auto-Submitted` (any value but "no"), `X-Autoreply`, `Precedence` | [RFC 3834](https://www.rfc-editor.org/rfc/rfc3834); Warmbly `replyclassify/headers.go:46-82` | **Matches** (`triage.ts:68-77`) |
| Categories: interested, not interested, ask later, referral or wrong person, out-of-office, unsubscribe, bounce | [Reply.io, 2026-08-03](https://how.reply.io/learn/reply-classification); Sellbird `handler.py:44-54` | The Worker has no `referral` or `out_of_office` label; the send log's `reply_class` has `auto` but no referral (template, Send log) |
| Stop on any reply first, then put the sequence back if it was out-of-office, moved to the return date | AgentSDR `src/lib/crm/outOfOffice.ts:13-25`; Warmbly parses return dates (`replyclassify/returndate.go:27-113`); cold-cli leaves auto-replies out and keeps the sequence (`reply.go:391-411`); Sellbird sends them to a person (`handler.py:1056-1061`) | **Unwritten** (row N1) |
| A referral is a new contact, not a dead end | Reply.io, above | **Unwritten.** Under the list rules a referred address isn't on the approved list, so it can't be written to without Zach adding it (row N1) |
| Stop when a colleague at the same business replies | Sellbird `sender.py:837-839`; cold-cli optional `stop_on_domain_reply` (`reply.go:310-330`) | Not written; rare for one-person businesses, but a two-owner business with two listed addresses is possible (row N1) |
| A model's label applied only above a confidence floor; a rules match for "stop" forces the stop | AgentSDR: 0.85 floor (`src/lib/calls/leadStage.ts:362`), do-not-contact forces confidence 1 (`src/lib/crm/handlers.ts:316-329`) | No model in the Worker, which is right for O1 (row L5 for O2) |
| Legal or complaint words go to a person and never get an automatic answer | Sellbird `handler.py:485-500` | Every reply goes to Zach today. The cleaners' envelope already flags "read as legal cover" replies |
| Answer fast | Speed-to-lead studies (an hour, five minutes) are about inbound leads and phone calls ([HBR, 2011](https://hbr.org/2011/03/the-short-life-of-online-sales-leads); figures search result only) | The 2-business-day stop rule is the backstop; no stronger evidence found for cold-email replies |

**False opt-outs.** The Worker's opt-out list includes a bare `remove` and `not interested` (`triage.ts:40-49`). Erring
toward an opt-out is legally the safe side, as the code says, but a suppression lasts for every test and the digest
then counts the reply as an opt-out. For the cleaners' notes, which ask about spots and scratches, "remove" will turn
up in genuine answers. The tests cover our footer behind each quote marker (`test/workers/triage.test.ts:19-43`,
`84-95`) but not a quote with no marker (row N5).

## 5. Where the envelope stands

**Matches or beats practice**

- **Cap:** 15 first notes and 30 sends a day per mailbox is the vendors' ceiling, counted strictly (follow-ups
  included, across tests).
- **Cadence:** three touches at +3 and +8 business days, the conservative end of 2026 advice; same thread; never again
  for the test.
- **Content:** plain text, no tracking, no first-note link, one link on the sending domain's family; all seven repos
  that send default the same way or stricter on tracking.
- **Authentication:** SPF, DKIM and DMARC aligned on the subdomain, more than a non-bulk sender needs.
- **Compliance:** truthful sender, postal address, a reply opt-out honoured at once, suppression across tests.
- **Stop rules:** per contact, per test and per channel, set before sending and never loosened. None of the seven
  repos, in the files read, pauses new sends on a count of replies awaiting a human answer, or stops a test on
  confused replies; those are ahead of practice. The bounce stop is computed per test, which Sellbird gets wrong.
- **Warm-up:** genuine conversations and a slow first week, not an engagement pool.

**Falls short**

- No rule for auto-replies, out-of-office notices, referrals or a colleague's reply (N1).
- No domain check before a batch, while the O2 gate's bounce bar is under 3% (N2).
- Tallybin's envelope is missing, and the warm-up limit isn't written for the mailbox as a whole (N3).
- When the cap binds, follow-ups wait instead of first notes; MLK Day isn't settled for the pet-sitter schedule (N4).
- The Worker's opt-out matching can fire on "remove" or on a marker-less quote (N5).
- Forms: no rule for "no solicitations" sites or captchas (N6).
- No placement check until A1 lands, and no check during a test for a quiet slide into spam (N7, L1).

## What to adopt

Effort is session hours, plus Zach's minutes where he must act. "Prompt change?" marks a change to what an agent
reads (the scout, the critic or a drafting prompt), which needs the calibration run and apply that
`docs/factory.md` describes. "Zach's call?" follows `AGENTS.md`: money, accounts, domains, legal and loosening a stop
rule are his; anything else reversible is the main session's. "Before the first send" rows are flagged at the top.

| # | What | What it prevents | When | Effort | Who | Prompt change? | Zach's call? |
|---|---|---|---|---|---|---|---|
| N1 | **Reply rules for the edge cases**, in the envelope template's stop rules and the send log's `reply_class`: a human reply always stops the contact; an auto-reply or out-of-office doesn't, and the next touch moves to the stated return date (or keeps its date if none is given); a referral ("write to my partner") is recorded, and the new address is written to only if Zach adds it to the list; a reply from anyone at the business stops every contact there. Sources: AgentSDR `src/lib/crm/outOfOffice.ts:13-25`; cold-cli `internal/reply.go:310-330`, `391-411`; Sellbird `sellbird/agents/sender.py:837-839`; [Reply.io](https://how.reply.io/learn/reply-classification) | Follow-ups to someone on holiday being dropped or doubled; writing to an address nobody approved; a second note to a business that already answered | **Before the first send** (Jan 5) | 1 h; Zach 5 min | Research or main session (docs) | No | **Yes**: "auto-replies don't stop the contact" loosens the template's "any reply" rule |
| N2 | **A domain check before each batch**: a read-only script that looks up the MX record (or an A record fallback) for each address's domain in the batch and lists those with none, so Zach drops or replaces them before sending. DNS only, no service or account. Sources: O2 gate "bounce rate under 3%" (`docs/outreach-autonomy.md`); review's 3 to 8% guess ([outreach review](../reviews/2026-12-14-outreach-effectiveness.md), section 2); vendor "under 2%" (search results, [ZeroBounce](https://www.zerobounce.net/role-based-emails)) | Certain bounces that cost reputation, trip the 5% stop or fail the O2 gate | **Before the first send** (Jan 5) | 2 h | Build session | No | No |
| N3 | **One mailbox, one ramp**: write Tallybin's envelope from the template before any Tallybin cold send, and state the warm-up week's limit (5 first notes a day Jan 5 to 7) as a mailbox limit across all tests in each envelope. Sources: `docs/tests/2026-12-organizer-ledger-test-plan.md:172`; `docs/decisions.md`, "One mailbox cap across tests"; [lemlist](https://help.lemlist.com/en/articles/4508367), [Smartlead](https://www.smartlead.ai/faq/daily-sending-limits) | Two tests together doubling the first week's volume; a test sending with no approved envelope | **Before the first send** (Tallybin's) | 1 h; Zach 10 min | Research session | No | **Yes**: Zach approves each envelope |
| N4 | **Follow-ups first when the cap binds**: on a day whose sends due exceed 30, follow-ups due go first and first notes fill what's left; a pet-sitter schedule line on whether Mon Jan 18 (MLK Day) counts as a business day. Sources: AgentSDR `src/lib/outreach/scheduler.ts:130-141`; Sellbird `sellbird/agents/sender.py:761-780`; this report's count of the pet-sitter schedule | Follow-up spacing drifting by days, which blurs reply-by-touch counts and the read dates | Before Jan 19 (and before the cleaners' window) | 0.5 h | Main session (docs) | No | No (reversible; the cap's numbers don't change, the schedule may stretch a few days) |
| N5 | **Fewer false opt-outs in the Worker**: drop lines that repeat our own sent note or footer before matching (as Sellbird does), and match `remove` only with "me", "us" or "from your list" near it; tests first, `/code-review` high (it touches what stops email). Sources: `workers/outreach-replies/src/triage.ts:40-49`, `79-111`; Sellbird `sellbird/agents/handler.py:857-866`; Warmbly `internal/app/replyclassify/lexicon.go:248-259` | A real answer suppressed for every test and counted as an opt-out | Before Jan 26 (the cleaners' first send) | 2 h | Build session | No | No |
| N6 | **Form rules**: skip a form on a site that says it accepts no solicitations; never solve a captcha for an agent; Zach submits every form by hand (already true in O1). Sources: [15 U.S.C. 7702(6)](https://www.law.cornell.edu/uscode/text/15/7702) (no settled answer on forms); the session rules against bypassing bot checks | Breaking a site's own terms; an agent getting around a captcha at O2 | **Before the first send** (Jan 5) | 0.25 h | Main session (docs) | No | **Yes**: legal |
| N7 | **Seed test before the first send**: once A1 lands, run checklist step 10 with each test's real first note to the four mailboxes before its first batch; if A1 isn't done by Jan 4, the Jan 5 sends wait. Sources: `outreach-o1-setup-checklist.md`, step 10; [FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) (postal address) | A first batch that lands in spam, or goes out without the address the law requires | **Before the first send** (Jan 5) | Zach 15 min | Zach | No | Already his (A1 is an account) |
| L1 | **A seed re-check during a test**: after every 30 first notes, send the current note to the four seed mailboxes and record the folder; any spam placement pauses new first notes. Sources: [Postmaster dashboards](https://support.google.com/mail/answer/14668346) (little data at low volume); `digest.ts:236` (complaints never reach the Worker) | A slide into spam that no complaint count or dashboard would show | During the Jan sends | Zach 10 min a week | Zach sends; main session records | No | No |
| L2 | **A daily due list**: a read-only script over the private send log and the digest's D1 tables that prints today's follow-ups due, how many first notes fit under the cap, and any stop rule met. Sources: cold-cli checks replies and bounces before each send pass (`internal/tick.go:46-131`) and balances one account's limit across campaigns (`internal/scheduler.go:264-413`) | Miscounts across three tests; Zach's minutes per batch | Before Jan 12 (when follow-ups and first notes overlap) | 4 h | Build session | No | No |
| L3 | **Code checks for `send_outreach`**, written into its design at O1's gate: a fixed pre-send gate (recipient on the approved list, at most one link and only on the `autoshed.app` family, postal address present, no unfilled merge field, plain text, no unknown link or phone number in an agent-written draft); a follow-up only after the step before it went out; a fresh read of replies, bounces and the kill switch before every send pass. Sources: Sellbird `sellbird/gate.py:170-243`, `491`, `sellbird/agents/sender.py:761-780`; cold-cli `internal/tick.go:46-131`; AgentSDR `src/lib/outreach/scheduler.ts:194-201` | An agent sending outside the envelope, a sequence sent at once, a stop missed by minutes | At O1's gate (design), built after it | 1 h design now; build later | Research session drafts; build session | No | No (the envelope stays his) |
| L4 | **Read the refusal**: in `send_outreach`, a 4xx slows down, Gmail's daily-quota code pauses the mailbox for the day, a 5.7.x reputation block pauses everything and asks Zach; an auth failure says nothing about reputation. Sources: OpenOutSend `openoutsend/emails/delivery_policy.py:39-102`; [Workspace limits](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace) | Retrying into a block; reading a network error as a reputation problem | After O1's gate | 2 h | Build session | No | No |
| L5 | **Approval levels per operation**: sending needs the envelope's approval (and each reply answer Zach's, until a later decision); an opt-out, a suppression and a pause need no approval, because "waiting for permission to stop is the harm"; an approval names its recipient and lapses if the thread changes. Model labels for replies only as suggestions above a confidence floor, with a rules opt-out always winning. Sources: Jason `docs/contracts/operations/message.send.json:9`, `plugins/reply/modules/optout.js:1-2`; Warmbly `internal/app/aitools/tools_inbox_send.go:18-22`, `69-83`; AgentSDR `src/lib/crm/handlers.ts:316-329` | An agent waiting for permission to stop, or acting on a stale approval | After O1's gate (O2) | 1 h design | Research session | Yes, for the reply-triage prompt at O2 | No |
| L6 | **The mailbox's own Sent folder as the day's count** for `send_outreach`, so Zach's hand-sent mail and warm conversations count against the cap. Source: OpenOutSend `openoutsend/emails/warmth.py:1-33` | The agent's count and the mailbox's real volume disagreeing | After O1's gate | 1 h | Build session | No | No |
| L7 | **Read Google's policies before O2 sends through the API**: the AUP's "unsolicited mass email", the Program Policies, and the Gmail API's per-user quotas (100 units a send, the daily limits still apply). Sources: [AUP](https://workspace.google.com/terms/use_policy/), [Program Policies](https://support.google.com/mail/answer/16734397), [Gmail API quota](https://developers.google.com/workspace/gmail/api/reference/quota) | An account suspended for automated sending | At O1's gate | 0.5 h | Research session | No | **Yes**: the account is his |
| X1 | A warm-up pool or service that opens, stars, rescues or replies to mail automatically. Sources: Warmbly `warmup_engagement.go:50-79`, `103-138`; [GMass](https://www.gmass.co/blog/warmup/) | — | Never | — | — | — | — |
| X2 | An agent that drafts, sends and answers replies holding the mailbox credentials with no approval step. Source: OpenOutSend `openoutsend/send_pass.py:117` | — | Never under this plan | — | — | — | — |
| X3 | Open or click tracking, tracking redirects or shorteners. Sources: section 1 | — | Never | — | — | — | — |
| X4 | Defaults that keep writing to someone who replied. Source: Warmbly `000001_baseline.up.sql:574`, fixed in `000029_stop_on_reply_default_on.up.sql:10` | — | Never | — | — | — | — |
| X5 | A fourth or later touch. Sources: section 3 (no complaint data; vendors advise 3 to 7) | — | Not without the lab's own reply-by-touch counts | — | — | — | — |
| X6 | Installing or running any of the seven repos. Sellbird, for one, reads Claude Code's own sign-in token from disk to call an undocumented endpoint (`sellbird/integrations/quota.py:50-96`) | — | Never | — | — | — | — |

## Less of Zach's hands

What would let outreach run with less of Zach's time, and the gate each needs under `docs/plan.md` and
`docs/outreach-autonomy.md`. None skips a gate. Zach's hands today: approve each list and openers, send every note
and form, keep the send log, count the cap, answer every reply.

| Work | What would take it off Zach | Evidence it can be done safely | Gate it needs |
|---|---|---|---|
| **Drafting notes and openers** | Already an agent's in O1; Zach approves openers with the list | The O1 gate measures it: drafts edited beyond the greeting, and opener errors | None more. O1's gate (two tests with 10% or fewer edits and no wrong fact) is what lets drafts go out unedited at O2 |
| **Counting the cap and what's due** | The daily due list (L2) and the domain check (N2): read-only scripts, no sending | cold-cli's per-tick reply check and cross-campaign balance (`tick.go:46-131`, `scheduler.go:264-413`) | **None**: they read and report, like the pre-batch steps, and automate no later phase. Main session's call |
| **Placing drafts in the mailbox** | Drafts created in the outreach mailbox's Drafts folder for Zach to send with one click | The review's "one-click drafts" option (`decisions.md`, D2) | **O1's gate**, where D2 says how O2 sends is decided; it also needs Zach to grant mailbox access (an account) |
| **Sending inside the envelope** | `send_outreach` with L3 to L6 in code, the kill switch and the envelope it can't edit | Sellbird's gate and follow-up order; OpenOutSend's refusal policy; Jason's and Warmbly's approval levels | **O1's gate**, then **O2's gate** to keep it (two tests with no envelope breach, bounces under 3%, no complaint). L7 before the first API send |
| **Reply triage** | Rules today (the Worker); at O2 add referral and out-of-office labels with return dates, and model suggestions above a confidence floor, a rules opt-out always winning | Warmbly's three layers; AgentSDR's 0.85 floor and forced do-not-contact; Sellbird's escalation words | Labels by rules (N1, N5): **none**, they only label. Model triage and drafted answers: **O2** (`outreach-autonomy.md`: "From O2 the agent triages replies and drafts answers, and Zach approves each answer") |
| **Sending the page link to someone who asked** | A fixed template sent by the agent, the one reply worth automating first ([outreach review](../reviews/2026-12-14-outreach-effectiveness.md), section 8) | — | **After O2's gate**, as its own decision: the plan keeps replies human-approved and calls an agent answering on its own "a separate later decision" |
| **Seed tests** | Agent sends to seed mailboxes Zach owns and reads the folders | Checklist step 10 | **O2**, with sending |
| **Reading the result** | Two blind readers already; the main session prepares the sheets | `reading-replies.md` | None; Zach settles differences and decides build, hold or drop, always |

Not on this list, on purpose: lists from new sources, new channels (O3), any reply sent without Zach's approval, and
anything about money, accounts, the domain or the footer, which stay his under every stage.

## What this report didn't do

- Didn't run any repo's code, sign up for any tool, start a trial or send anything (non-goals X2 and X4 of the
  brief). No Reddit (X3).
- Didn't change any envelope, plan, template or code (X1). The counts for Jan 19 are this report's arithmetic from
  the pet-sitter envelope's schedule, assuming MLK Day counts as a business day; they are a reason to adopt N4, not a
  new schedule.
- Didn't check whether the Workspace subscription is still on trial; at 30 a day the trial limits wouldn't bind.
- Didn't verify the state statutes beyond Ohio's and Michigan's pages, the 2026 penalty notice or the speed-to-lead
  figures on their own pages; those rows say "search result only".
- Didn't check how many genuine warm-up conversations the mailbox has had since 2026-12-15.
