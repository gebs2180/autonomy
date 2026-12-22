# Jan 5 rehearsal: pet sitters and organizers

A paper walk through both cold-email tests, from 2026-12-22 to the last read on 2027-03-23. Read-only: nothing was
sent, no form was submitted, nobody was contacted, and no other document was changed. Line numbers are from `main` at
`b4153bf`. Businesses appear only as list row numbers; anything that names one is in the private note
`autoshed-private/2026-12-22-jan5-rehearsal-private.md` (not committed).

## Verdict

**Not ready today; ready by Jan 5 if the four blockers below are cleared.** The schedule, the mail setup, the page links
in the notes and the lists hold up better than expected. The main risks are the postal address, which depends on other
people over the holidays, and an offer of ten free places that follow-up 1 doesn't limit.

| | Count |
|---|---|
| Blockers for Jan 4–5 | 4 (B1–B4) |
| Fix before the first follow-ups, Fri Jan 8 | 5 (F1–F5) |
| Fix later, each with its date | 6 (L1–L6) |
| Checked and fine | [listed](#checked-and-fine) |

## Blockers

### B1. No postal address, so no note can go

- **Where:** `docs/zach-queue.md:34`; footers at `2026-12-petsitter-waitlist-envelope.md:86` and
  `2026-12-organizer-ledger-envelope.md:229`; `outreach-o1-setup-checklist.md:14-16`.
- **Evidence:** the footer still reads `[postal address]`. Form 1583 needs a second ID, an online notary and the
  location's approval. The row says both "Parked by Zach, 2026-12-18" and that Jan 5 waits on it. The provider's
  approval time isn't written down anywhere, and two holidays fall inside it.
- **Replace** "Parked by Zach, 2026-12-18." with: "Reopened: ID and notary by Mon Dec 28, so the location has a week to
  approve it."
- **Who, how long, latest:** Zach; about 45 minutes (my estimate) plus the wait; ID and notary by **Mon Dec 28**,
  approval by **Mon Jan 4**. If it slips, the envelopes already say what happens: the start moves to the first Tuesday
  after approval, and every date moves by whole weeks.

### B2. The pet-sitter envelope isn't approved, and still holds notes for an app that doesn't exist

- **Where:** `2026-12-petsitter-waitlist-envelope.md:6` (nothing goes until Zach approves it), `:125-162` (the "working
  first version" notes), `:184` (says to delete them).
- **Evidence:** line 139 says "I built a small holiday waitlist for sitters". The live page says "Not built yet".
  Copying from the wrong section sends an untrue note.
- **Delete** lines 125 to 162. Stop before "## Contact-form sitters": those rules stay. In line 96, replace
  `[page link from the test plan]` with `https://sitslot.autoshed.app/?utm_source=direct-note`.
- **Who, how long, latest:** main session, 10 minutes, by **Wed Dec 30**; then Zach approves it (queue C4, 30
  minutes) by **Mon Jan 4**.

### B3. The organizer podcast email due Mon Jan 4 has a dead link and an untrue sentence

- **Where:** the private warm-channel drafts, draft 1, lines 50 and 59. Exact text is in the private note.
- **Evidence:** its link, `https://autoshed.app/go/host/tallybin`, returns 404. The renamed
  `https://autoshed.app/go/host/bowerkeep` works and records `host`. The draft also says "Nothing exists and nothing is
  for sale". Bowerkeep has had a working first version since 2026-12-18, and the cold note says "I built a small
  tracker" the next morning.
- **Replace** the link with `https://autoshed.app/go/host/bowerkeep`, and "I'm deciding whether to build something
  small for it. Nothing exists and nothing is for sale." with "I've built a small first version of a tracker for it.
  It's new and rough, and nothing is for sale yet."
- **Who, how long, latest:** main session, 5 minutes, by **Thu Dec 31**. The email can also simply wait; nothing
  else depends on it.

### B4. Six old Gmail drafts could be sent by mistake

- **Where:** `docs/zach-queue.md:35`; `2026-12-organizer-ledger-envelope.md:277-278`.
- **Evidence:** both lines say the six Columbus drafts follow the December note and predate the current text. They
  would sit beside the new drafts. I did not open the mailbox, so I haven't confirmed they are still there.
- **Replace** the action in line 35 with: "Bowerkeep: delete the six December drafts. New drafts come from the approved
  envelope only."
- **Who, how long, latest:** Zach, 5 minutes, by **Mon Jan 4**.

## Fix before the first follow-ups, Fri Jan 8

### F1. The first note promises ten free places; follow-up 1 offers one to everybody

- **Where:** `2026-12-organizer-ledger-envelope.md:224-226` (first note), `:238-239` (follow-up 1), `:56-60` (the rule).
- **Evidence:** the first note is free "for the first ten Ohio organizers". Follow-up 1 then sends every silent
  organizer a personal invite and says "free while it's early". A link sent before the tenth account still works after
  it: the app checks only expiry, uses and revocation (`app/lib/invites.ts` in the app repo). Nothing says what
  follow-up 1 becomes once the places are gone. The page doesn't mention ten places either.
- **Replace** the first sentence of follow-up 1 with: "It's built, and free for the first ten organizers. There's still
  a place as I write this. Your own invite link (sample data is already in, so you can look around first):"
- **Add**, for use once ten accounts exist: "It's built, but the first ten free places are taken. If you'd like the
  next one, the list is here: `https://bowerkeep.autoshed.app/?utm_source=direct-note`"
- **Add** to line 60: "When the tenth account opens, Zach revokes every unused invite on `/admin` the same day."
- **Who, how long, latest:** wording is Zach's, 5 minutes, by **Thu Jan 7**.

### F2. Making invites is hand work nobody has scheduled

- **Where:** `2026-12-organizer-ledger-envelope.md:32`; `docs/revenue/january-runbook.md:24`.
- **Evidence, from the app's code:** each invite is made on `/admin`. Its link is **shown once** and only a hash is
  kept, so a link not copied is lost. Defaults are one use and 30 days. The page lists the newest 100 invites, and the
  list has more rows than that. The first two are needed Fri Jan 8 and the next three Mon Jan 11.
- **Add** to line 32: "Make each invite the morning its follow-up goes. Label it `org-` and the list row number, one
  use, 60 days, and paste the link straight into the send log's `notes`."
- **Who, how long, latest:** main session writes the line, 5 minutes; Zach makes them, about a minute each. By
  **Fri Jan 8**.

### F3. One bounce in the first week stops a test

- **Where:** `docs/tests/envelope-template.md:55`; `scripts/due-today.mjs:236`;
  `workers/outreach-replies/src/digest.ts:228`.
- **Evidence:** "over 5%" has no minimum. I ran the due list on a made-up log with one bounce in three first notes: it
  stopped the test and listed none of its follow-ups. The Worker's digest printed the same stop on made-up mail. Until
  a test has sent 20 notes, any single bounce trips it, and each test sends only 7 or 8 in the first week.
- **Replace** "or bounces over 5% of first notes sent" with "or bounces over 5% of first notes sent once 20 have gone;
  before that, 2 bounces". This loosens a stop rule Zach accepted, so it is **his decision**. The two code lines follow
  in a small build PR.
- **Who, how long, latest:** Zach, 2 minutes, by **Mon Jan 4**. If it stays, expect to stop early and check the
  address by hand.

### F4. The send log doesn't exist, and one contact form breaks both scripts

- **Where:** `scripts/due-today.mjs:154`; `workers/outreach-replies/scripts/record-sends.mjs:82`;
  `docs/tests/envelope-template.md:142-160`.
- **Evidence:** `autoshed-private/sends.csv` isn't there yet. A form contact has no address, and one blank
  `contact_email` makes both scripts refuse the whole file. 22 sitter rows and 28 organizer rows are form only,
  including 7 of organizer rows 1–30, so this can happen in week one.
- **Add** under the send-log table: "For a form with no published address, set `contact_email` to `form@` plus the row,
  such as `form@org-012.invalid`. Give each row its own domain." I tested this: both scripts accept it. With a shared
  domain, one person's reply ends every form contact, because the script reads them as one business.
- A stand-in address can't take follow-up 1, so skip that line when the due list prints it.
- **Who, how long, latest:** main session, 10 minutes, by **Mon Jan 4**. The run sheet has the command for the file.

### F5. "The first ten Ohio organizers" is written to people outside Ohio

- **Where:** `2026-12-organizer-ledger-envelope.md:224-226`.
- **Evidence:** 51 of the 117 rows are in Indiana, Kentucky, Pennsylvania or Michigan. The send order is Priority 1
  first: Columbus, Cleveland, Cincinnati, then the other metros. Priority 1 has at most 30 rows in those three cities,
  so the first out-of-state note could go as early as **Thu Jan 14**, inside the 30 that decide the test.
- **Replace** "for the first ten Ohio organizers" with "for the first ten organizers", here and at line 56. Or keep
  the word and drop the 51 rows, which leaves the list well short of the planned 100 to 120.
- **Who, how long, latest:** Zach, 2 minutes. Best by **Mon Jan 4**, so every organizer gets the same offer.

## Fix later, each with its date

| # | Problem and evidence | Exact change | Who, minutes, latest |
|---|---|---|---|
| L1 | **The sitter area rule and the list disagree.** `2026-12-petsitter-waitlist-envelope.md:27` names four Ohio cities; `:28` says "32 rows". The approved list has 110 rows, 23 of them outside Ohio, and the list itself says those need Zach's yes. | Line 28: "the private list (110 rows), approved by Zach 2026-12-20". Line 27: add the other areas, or drop the rows | Zach, 5, **Mon Jan 4** (it is part of what he approves) |
| L2 | **The organizer list is 117 in the plan, 113 in the list.** Its own count drops rows 12 and 13, holds 11 and pauses 88. `2026-12-organizer-ledger-envelope.md:35-36`. | "117 rows, 113 ready to send" | Main session, 2, **Mon Jan 4** |
| L3 | **"Now that the rush is over … over Christmas" goes stale.** `2026-12-petsitter-waitlist-envelope.md:78-79`. First notes run to Feb 24. | From Mon Feb 1: "{opener} A question about the holidays: when someone cancelled over Christmas, how did you decide who got the slot?" | Zach, 2, **Mon Feb 1** |
| L4 | **The Worker never records follow-up 2.** `workers/outreach-replies/src/schema.ts:77` allows one row per contact and template, and `record-sends.mjs:21` knows only `first` and `follow_up`, so the second is dropped silently. The digest under-counts sends. `due-today.mjs` reads the CSV and is right. | Build PR: record `follow_up_1` and `follow_up_2`. Until then use `due-today.mjs` for the cap, never the digest | Build session, about 30, **Fri Jan 15** (first follow-up 2) |
| L5 | **Old name in open rows.** `docs/zach-queue.md:24, 35, 43, 54, 62, 78`. The live app shows only Bowerkeep, and old links redirect with their query kept. | "Tallybin" to "Bowerkeep" in those rows (repo and Worker names stay) | Main session, 5, **Sun Jan 3** |
| L6 | **Stale rows Zach might follow.** `zach-queue.md:143` still schedules friend texts for Dec 27 to Jan 2, dropped 2026-12-20. `:36` (connect the mailbox, Jan 4) has no steps. `2026-12-organizer-ledger-test-plan.md:34` says there is no working product. | Strike the friend texts. Move A5 to after Jan 8, since hand sending doesn't need it. Line 34: "a working first version exists since 2026-12-18" | Main session, 10, **Sat Dec 26** |

## Pass marks: how to count them

The marks stay as set. These are places where two people could count the same reply differently, so write the rule down
**before Jan 5**. Main session, 15 minutes; Zach confirms.

| Mark | Can be read two ways | Proposed rule |
|---|---|---|
| Sitters, "interest" (`…petsitter-waitlist-test-plan.md:55`) | "Asked for the page", but follow-up 1 sends everyone the page. Is letter C interest? Is a sign-up with no reply? | "Interest is a reply that says yes, asks to see or use it, or picks C, **or** a sign-up. Clicking or praising isn't." |
| Sitters, "no reply calls it a problem" (`:84`) | Letter B says "a headache … not one I'd pay to fix" | "B counts as calling it a problem. It doesn't count as their own unless they describe a case." |
| Organizers, "a real client purchase" (`…organizer-ledger-test-plan.md:87`) | See the count, below | "An entry the organizer confirms is a real client's. An entry nobody confirms is reported beside the mark, not in it." |
| Organizers, "first 30 contacted" (`:97`) | A bounce isn't "contacted". Form contacts count, but with no published address they never get an invite unless they reply | "The first 30 in send order that didn't bounce, forms included. Report how many never had a link." |

**Can the numbers be produced?**

- **Sitter sign-ups: yes.** Sitslot's admin page counts sign-ups by source, and the notes' link records `direct-note`.
  It needs Zach's admin account first (C4).
- **Organizer purchases: only partly.** Bowerkeep's admin page counts accounts with a non-sample purchase within 14
  days. It is one total for the whole app. It includes Zach's own and test accounts, can't tell an invented entry from
  a real one, and doesn't say which organizer it was. The invite list shows which labelled invites were used. So: use
  the labels in F2, note the total on Jan 5 before any invite goes, and ask each organizer who opens an account whether
  the entry was real.
- **Replies: by hand only.** The digest's reply count is wrong in both directions (see the next section).
- **The Feb 10 read** works for accounts opened by Jan 27. The plan already says to wait for a later one if it could
  change the result.

## The first three contacts of each test

All names are made up. Replies were run through the Worker's own `handleEmail` in a temporary local test, since
deleted. Its existing suite passes, 95 of 95.

### Dates and sends

| Contact | First note | Follow-up 1 | Follow-up 2 |
|---|---|---|---|
| Sitter 1 "Maple Paws", 2 "Juniper Pet Care", 3 "Old Oak Sitting" | Tue Jan 5, 9–11 AM | Fri Jan 8, page link | Fri Jan 15, letters A–D |
| Organizer 1 "Tidy Finch", 2 "Clear Shelf" | Tue Jan 5, 9–11 AM | Fri Jan 8, own invite | Fri Jan 15, letters A–C |
| Organizer 3 "Calm Closet" | Wed Jan 6, 9–11 AM | Mon Jan 11, own invite | Tue Jan 19 (Jan 18 is a holiday) |

All go from `zach@hello.autoshed.app`, each with the footer. Jan 5 is 5 first notes, the warm-up limit. Jan 8 is 5
sends, Jan 15 is 20 and Jan 19 is 30, the cap.

As they would read, with a plain opener:

> **Sitter 1, subject `holiday cancellations`.** Hi Maple Paws team, You look after pets around Columbus. A question now
> that the rush is over: when someone cancelled over Christmas, how did you decide who got the slot? …
>
> **Organizer 1, subject `product returns for clients`.** Hi Tidy Finch team, You organize homes around Columbus. How do
> you keep track of what you bought for which client, and what still has to go back? …

### What comes back

| Reply | What the Worker does | What Zach does |
|---|---|---|
| **Yes** ("Sure, send it over") | `reply`, tied to the test | Answer the same day. Log `yes`, interest `yes`. No more touches. |
| **A no with a reason** ("We just text regulars, it's fine") | `reply` | Log `no`. It is a real answer against the idea. |
| **A useful no containing "no thanks" or "no thank you"** | `opt_out`, **suppressed for every test** | Respect it, but count the reply too. The digest shows only an opt-out. |
| **"No thanks"** | `opt_out`, suppressed | Log `opt-out`. Nothing more, ever. |
| **"Take me off your list", "Stop.", "This is spam"** | `reply`, **not suppressed** | Add it to the suppression list by hand the same day. Log the last as `complaint`; two stop the test. |
| **Out of office, marked automatic** | `auto_reply`, contact continues | Log `ooo` with the return date in `notes`; the next touch moves. |
| **Out of office, not marked** | `reply` | The same, by hand. |
| **Bounce** | `bounce`, suppressed | Log `bounce`. In week one it also stops the test (F3). |
| **A colleague, or the same person from another address** | `reply`, "no test matched" | Log it on the original row. That stops everyone at the business. |
| **Sitter signs up on the page** | Nothing | Log `signed_up`. It isn't a reply. |
| **Organizer opens an account** | Nothing | Check the invite label on `/admin`. Log `signed_up`. No follow-up 2. |

The digest on that made-up set said "Replied: 7 (50%); opt-outs: 3". Treat it as an alarm bell, not the count: read
every message in the inbox. The missed opt-outs matter most, because an ignored one is the worst outcome here.

**Sign-up friction, organizers:** an invited organizer still needs a password of at least 15 characters and must
confirm their email. Expect some to stop there. Follow-up 1's offer to set it up together covers it.

## Day by day

| Dates | What Zach does | What must exist first |
|---|---|---|
| Tue Dec 22 – Thu Dec 31 | Form 1583 (by Dec 28). Two or three genuine conversations a day from the new mailbox. The sitter podcast email and group message Dec 29–30, from his own accounts | Second ID, notary; the B2–B4 edits |
| Sat Jan 2 – Mon Jan 4 | Terms draft (Jan 3), then the Jan 4 run sheet below | Address approved, envelope approved, four seed mailboxes |
| Tue Jan 5 – Thu Jan 7 | 5 first notes a day: sitters 3, 2, 3 and organizers 2, 3, 2 | Seed test passed in all four |
| Fri Jan 8 – Mon Jan 11 | The first 10 follow-up 1s, 5 a day | 5 invites (F2), the F1 wording |
| Tue Jan 12 – Thu Jan 14 | 15 first notes a day. The 30th organizer note goes Jan 14 | Fewer than 6 replies waiting |
| Fri Jan 15 | 20 follow-ups, including the first follow-up 2s | L4 known |
| Mon Jan 18 | Nothing: federal holiday | — |
| Tue Jan 19 – Wed Jan 20 | 30 sends each day. Checkpoint Wed Jan 20: no reply at all in a test means its first notes pause | A decision from Zach if so |
| Thu Jan 21 – Wed Feb 24 | The combined table, `2026-12-organizer-ledger-envelope.md:108-162` | The February wording by Feb 1 (L3) |
| **Wed Feb 10** | Read organizers, first 30, once | Entries confirmed as real |
| Thu Feb 25 – Tue Mar 9 | Last organizer first notes Feb 25. Last follow-up 2: sitters Mar 8, organizers Mar 9 | — |
| **Mon Mar 22, Tue Mar 23** | Read sitters; read the whole organizer list | — |

**Both tests fit in one mailbox.** I recomputed every row of the combined table by script: weekdays, both holidays, the
three- and five-day gaps, row totals, and the 15 and 30 caps. No errors. There is no slack, though: 30-send days recur
weekly to Mar 9, and answering replies comes on top. Any warm-channel message sent from this mailbox counts too.

## Would I answer? Four notes read as a busy owner

1. **Sitter first note, opener about their own waiting list: yes, probably.** One specific question I have an opinion
   on, and nothing to buy. I would answer in a line.
2. **Sitter first note, plain opener: maybe.** "You look after pets around Columbus" says nothing a mail merge
   couldn't. The question saves it if I had a cancellation. The subject `who got your freed Christmas slots` assumes I
   had some. `holiday cancellations` is the safer one.
3. **Organizer first note, opener about shopping and returns: yes.** It names a chore I dislike and admits the tool is
   rough. The long sentence about ten places reads like an offer with conditions, and is where I would stop.
4. **Organizer follow-up 1: probably not.** I didn't reply, and now I have a private sign-up link from a stranger. "I'll
   set it up with you" is the best line. The planned $12 a month is on the page but not in the note, so I might feel
   caught out later; "free while it's early" at least hints at it.

## Lists and openers

- **Duplicates:** none by site, trade name or address within the sitter list, and no site on both lists. Organizer rows
  11–13 are one franchise, already held or dropped. Organizer rows 43 and 114 share a trade name in different cities.
- **Probably related:** sitter rows 94 and 95 have near-identical names and share a sentence. Write to one only.
- **Weak rows:** organizer 27 (at capacity), 59 (fully booked) and 33 (site looks dead). Sitter 2, 34, 53 and 57 aren't
  taking clients; they can still answer the question.
- **Addresses:** the organizer list gives a literal address for 46 rows. Many others say "named email on site", so
  someone looks each one up on the day. Allow a minute each. Row 36's domain takes no mail: use the form.
- **Openers checked against the live sites on 2026-12-21: 38 of 227.** I found none false.

| List | Sampled | Confirmed | Not confirmed |
|---|---|---|---|
| Sitters | 19 | 16 | Rows 1 and 2 in part; row 3's page returns nothing to a script |
| Organizers | 19 | 17 | Rows 8 and 25 refuse automated reading |

- **Open rows 1, 2, 3 (sitters) and 8, 25 (organizers) by hand before they go.** Sitter rows 1–3 are the likeliest first
  sends. 5 minutes, Zach, by Mon Jan 4.
- **Will go stale:** sitter row 50's opener quotes a December "filling up" banner. Recheck it on the day.
- **True but off the subject:** organizer rows 20, 25, 26, 27, 90, 94 and 100. They read like filler, not like errors.

## US commercial email basics

A checklist, not legal advice.

| Item | State |
|---|---|
| Real sender name and working reply address | Yes |
| Physical postal address | **No** (B1) |
| Honest subject | Yes. `a returns tracker for organizers` is the plainest about being an offer |
| Clear way to opt out, in every message | Yes, in all six notes |
| Opt-outs honoured within 10 business days | By hand the same day; the Worker misses some wordings |
| Identified as an offer | The organizer note offers a free tool and says who built it. The sitter note offers nothing |
| Harvested addresses | Taken from each business's own site; no directory |

## Checked and fine

- Both sites, `autoshed.app` and Bowerkeep's sign-up, terms and privacy pages load. Old Tallybin links redirect with
  the query kept.
- The sitter page backs its notes: "Not built yet", mockup labelled, planned $8 a month. Bowerkeep's page backs "a first
  version works", "free" and "by invitation".
- Mail records for `hello.autoshed.app` are present: MX, SPF, DKIM and DMARC. Only the seed test shows they pass.
- The two spreadsheets for the warm channels carry only the Autoshed name.
- Jan 5, 2027 is a Tuesday.

## Not checked

- The Workspace mailbox and its drafts, the live reply database, and whether the deployed Worker matches `main`.
- The other 189 openers, and the live sign-up forms (reading only; none was submitted).
- iPostal1's approval time.

## Questions for Zach

**Answered 2026-12-22 (Zach): yes to all four recommendations** ([decisions](../decisions.md)).

1. Bounces: keep "over 5%" from the first note, or start it at 20 notes, with 2 bounces before that? (F3; I'd change it.)
2. Follow-up 1: use the "first ten" wording, with a second version once they are gone? (F1; I'd use it.)
3. "First ten Ohio organizers": drop "Ohio", or drop the 51 rows outside it? (F5; I'd drop the word.)
4. The 23 sitter rows outside Ohio: in or out? (L1; I'd keep them, sent last.)

## Run sheet: Mon Jan 4 and Tue Jan 5

**Stop rule for the whole sheet: any "no" on Monday means nothing goes Tuesday.**

### Mon Jan 4, about 2 hours

- [ ] The postal address is approved. If not, stop here: the start moves to the first Tuesday after it is.
- [ ] Sitslot: make the admin account, read the page once, approve the envelope (C4).
- [x] Answer the four questions above (done 2026-12-22).
- [ ] Delete the six December drafts.
- [ ] The main session has put the address in every draft. No note contains `[`, `{` or "Tallybin".
- [ ] Seed test: send each test's real first note, with a made-up business, to your Gmail, Outlook.com, Yahoo and
  iCloud mailboxes. All eight land in the inbox (Outlook's "Other" is fine) with SPF, DKIM and DMARC passing.
- [ ] Open the sites of tomorrow's five businesses. Is each opener still true? Is the address right? Does a form say
  "no solicitation"?
- [ ] On Bowerkeep's admin page, write down today's "real purchase within 14 days" number.
- [ ] Podcast host email, 9 to 11 AM, only with the B3 fixes.
- [ ] Make the send log. This leaves an existing file alone:

```powershell
$f='C:\Users\chief\projects\autoshed-private\sends.csv'; if (-not (Test-Path $f)) { 'test_id,contact_email,business,template,sent_at,edited,notes,channel,route,subject,opener,send_slot,touch,reply_class,interest,answer_letter,signed_up,status' | Out-File $f -Encoding ascii }
```

### Tue Jan 5, about 45 minutes

- [ ] Before 9: read the digest and the inbox. Any stop rule met? Is any of today's five on the suppression list?
- [ ] Print the day's allowance. It should say 0 follow-ups and 5 first notes:

```powershell
node C:\Users\chief\projects\autonomy\scripts\due-today.mjs C:\Users\chief\projects\autoshed-private\sends.csv 2027-01-05 --first-cap 5
```

- [ ] 9 to 11 AM Eastern, one at a time, a few minutes apart: sitter, organizer, sitter, organizer, sitter.
- [ ] Before each Send, read five things aloud: the business name, the opener, no link in the text, the address, the
  opt-out line. The sitter note says "Nothing exists yet"; the organizer note says "I built".
- [ ] Submit any form yourself, with your own name and email.
- [ ] Log all five rows, then record them as in `docs/tests/outreach-o1-setup-checklist.md:318`.
- [ ] At noon and 4 PM: check for bounces and replies. Answer people the same day. Add any "stop" or "take me off" to the
  suppression list by hand.
- [ ] Don't send a sixth note, however well it goes.

**Next:** Wed Jan 6, 2 sitters and 3 organizers; Thu Jan 7, 3 and 2; Fri Jan 8, the first five follow-ups, two of them
with fresh invites.
