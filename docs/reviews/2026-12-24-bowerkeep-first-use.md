# Bowerkeep first use, 2026-12-24

Would an organizer who opens the invite on a phone reach a real purchase without help? Four agents played organizers,
one at a time, from the invite to a first purchase. Report only: nothing in the app was changed.

**The testers were agents, not people.** What that can't show is in [Limits](#limits); read it before relying on the
table.

## Verdict

**Probably yes, for a purchase the client keeps whole. Not reliably, for a receipt where part goes back.** All four
testers finished all six jobs unaided, and the app's figures were right each time. But a receipt that is part kept and
part returned has no place in the app. All four had to split it into two entries and do the subtraction themselves, and
nothing on screen told them to. One said that outside a test they would have gone back to their notebook at that point.

Three small changes are worth landing before Mon Jan 4 (findings 1, 3 and 4), plus one line of text from finding 2.

## Results

| Job | Tester 1: Notes app, impatient | Tester 2: in a hurry, skims | Tester 3: careful spreadsheet | Tester 4: paper notebook, unsure of apps |
|---|---|---|---|---|
| 1. Open the invite, make an account, get in | Done | Done, first password refused | Done | Done |
| 2. Say what the app is for and what the example is | Done | Done | Done | Done |
| 3. Record $84.20, of which $31.50 goes back by Friday | Done, two entries | Done, two entries | Done, two entries | Done at the second try: one $84.20 entry, then edited into two |
| 4. Record the return after the refund | Done | Done | Done | Done |
| 5. Say what the client owes and where returns are listed | Done, right | Done, right | Done, right | Done, right |
| 6. Clear the example, keep the real purchase | Done | Done | Done | Done |
| Would they log the next real purchase here? | Probably | Probably | As a trial beside the spreadsheet | Maybe, and would keep the notebook |

Nobody was helped, so "done with help" is never used.

**The figures.** The app's rules say the client owes the sum of kept, uninvoiced purchases. By hand, $84.20 − $31.50 =
$52.70, owed both before and after the return. The app showed $52.70 to every tester, with $31.50 to return before and
nothing after. The example's totals also add up: $89.94 + $31.98 + $18.99 = $140.91 owed, and $55.96 + $44.97 = $100.93
to return. No calculation bugs found.

**What worked.** All four described the app correctly from its first two screens. All four named "To return" as
tomorrow's place to look. The heading "Bought Dec 24 · $84.20" reassured all four that their split was right.

## Findings

Ranked by how likely each is to cost a real purchase. This session repeated every finding itself in the running app;
what only one tester said is marked.

| # | Finding | Seen by | Before Jan 4? |
|---|---|---|---|
| 1 | A receipt that is part kept, part returned has no place to go | 4 of 4 | Yes: the hint |
| 2 | Getting in is the hardest part, and can ask for a password twice | 2 of 4, and this session | Yes: one line of text |
| 3 | "Save and log another" keeps the last status and return-by day | 3 of 4 | Yes |
| 4 | A return-by day on an "Undecided" purchase disappears | 1 of 4 | Yes |
| 5 | Example returns are mixed into the real return list | 1 of 4 | No |
| 6 | "Mark returned" gives no message and no undo | 1 of 4 | No |
| 7 | There is no receipt total, only a total for the day | 1 of 4 | No |
| 8 | "Clear sample data" acts at once | 4 of 4 | No |

### 1. A receipt that is part kept, part returned has no place to go

- **Where:** "Log a purchase". One cost, and one status for all of it.
- **What happened:** all four split the receipt and subtracted in their heads or on paper. Tester 4 first saved $84.20
  as one entry, then opened it to look for a way to send part back: "Where do I say thirty-one fifty of it goes back?"
  That was the closest they came to quitting. Tester 2: "I have to do the math and type it in twice."
- **If someone doesn't split it:** one $84.20 entry shows $84.20 owed as "Kept", and $0.00 owed as "To return" or
  "Undecided". The right answer is $52.70, so no single choice gives it.
- **The app's own notes know the answer.** `docs/property-tests.md` in `tallybin` says to log a part return as two
  purchases. No screen in these six jobs says so.
- **Smallest fix:** a line under Status: "Some of it going back? Log two: what stays, then what goes back."
- **Better, later:** an optional "Amount going back" box that saves both entries and does the subtraction.
- **Before Jan 4:** yes for the line. The box can wait for what real organizers say.

### 2. Getting in is the hardest part, and can ask for a password twice

- **Where:** "Create an account", then "Check your email".
- **What happened:** tester 1 called this the worst moment and tester 2 the closest to quitting, before seeing the app.
  Tester 2's 11-character password was refused; they typed it twice over to pass and said they wouldn't remember it.
- **Found by this session, not by a tester:** if the confirmation link opens in a different browser from the one used to
  sign up, the page asks for a new password, twice, and then a sign-in. That could happen when a mail app opens links
  in its own browser, or when the mail is read on a computer. The testers' phone kept everything in one browser, so none
  of them met it. The steps do work to the end.
- **Smallest fix:** on "Check your email", add "Open it on this phone, in this same browser."
- **Not proposed:** changing the password length or the confirmation step. How people sign in is Zach's decision.
- **Before Jan 4:** yes for the line of text.

### 3. "Save and log another" keeps the last status and return-by day

- **Where:** the purchase form, after "Save and log another". Status is below the fold on a phone.
- **What happened:** testers 1, 2 and 3 used it to enter the second half, and it was still set to "Kept". All three
  noticed. Tester 1: "If I hadn't scrolled down I'd have saved the return as kept." Tester 2 called it a close call.
- **What a miss costs:** the client is billed for bins that went back. Repeated here the other way round (return first,
  then the kept bins, status untouched): both saved as "To return", with $84.20 to return and $0.00 owed.
- **Smallest fix:** set Status back to "Undecided" and empty "Return by"; keep the store, card and day. The code's own
  comment lists only those three as kept.
- **Before Jan 4:** yes. It makes the figures wrong without a warning, and finding 1's advice sends people straight to
  this button.

### 4. A return-by day on an "Undecided" purchase disappears

- **Where:** the purchase form, the client page and "To return".
- **What happened:** "Undecided" is the starting status. Tester 4 entered $84.20 with a return-by day and left the
  status alone. The day was saved but is shown on neither the client page nor "To return", and the client list says
  only "1 purchase".
- **What it costs:** someone who fills in the deadline and trusts the app to remind them misses the store's deadline.
- **Smallest fix:** show "return by Dec 25" on undecided entries on the client page.
- **Better, later:** list undecided entries that have a return-by day on "To return", under their own heading.
- **Before Jan 4:** yes for the smallest fix.

### 5. Example returns are mixed into the real return list

- **Where:** "To return", until the example is cleared.
- **What happened (one tester):** with their own bins returned, tester 2 saw "2 items · $100.93", all from the example:
  "For a second it looks like I've got a hundred bucks of returns." Each row does say "(sample)".
- **Smallest fix:** leave example rows out of the count and total once a real purchase exists.
- **Before Jan 4:** no. Clearing the example solves it.

### 6. "Mark returned" gives no message and no undo

- **Where:** "To return".
- **What happened (one tester):** the row vanished. Tester 1 opened the client to check: "Did it take? Did I hit the
  right one?" A wrong tap can be put right on the client page, but nothing says so.
- **Smallest fix:** a message such as "Marked Bins returned", with a link to the client.
- **Before Jan 4:** no.

### 7. There is no receipt total, only a total for the day

- **Where:** the client page, and "Copy for invoice".
- **What happened (one tester):** tester 3 matches receipts to a card statement, so they typed "(receipt total 84.20)"
  into both item names. Repeated here: that text is copied into the client's invoice lines, and a second store on the
  same day is added into the same day total ($94.20 for two receipts).
- **Smallest fix:** show the store beside each day's subtotal, or add a notes box that stays off the invoice.
- **Before Jan 4:** no. Ask real organizers whether they match receipts first.

### 8. "Clear sample data" acts at once

- **Where:** the client list.
- **What happened:** all four noted that it didn't ask first. Nobody lost anything, and the message afterwards ("The
  purchases you added or moved to your own clients are still here") settled them.
- **Repeated here:** a real purchase logged on the example client also survives, and that client then stays in the list,
  still named "The Parkers (sample)".
- **Smallest fix:** none needed.
- **Before Jan 4:** no.

### Said once, no fix proposed

- Testers 1 and 3 said the "still being built… things may change" banner is a reason to keep their old system going.
- Tester 1 missed being able to attach a photo of the receipt.
- Testers 1 and 3 found nowhere to record the refund itself; "Returned" was enough for them.

## Limits

- **Agents stood in for people.** They read more, are more patient and make fewer slips than someone in a store parking
  lot. A clean sweep here means the path works, not that organizers will take it. It can't show whether anyone opens the
  invite, comes back the next day or cares enough to split a receipt. Only the first real accounts can.
- **They were handed the purchase.** Each was told what to record, so nobody had to decide to log something. What they
  said about using it again is a guess by an agent playing a part.
- **Four testers, one model, characters written by this session.** Agreement between them is weaker evidence than four
  strangers agreeing. Tester 2 was told to leave filled-in fields alone, which makes finding 3 more likely to come up.
- **Not an actual phone.** This was Chromium at 375 × 812 with touch, with no iPhone Safari, on-screen keyboard, password
  manager or mail app.

## How it was run

- `tallybin` at `b58db73`, in this session's own copy with a local database, the early-access settings, made-up accounts
  and a stand-in for email. The live site was not used.
- Testers were fresh Sonnet 5.6 agents. Each got the outreach note, the invite and a character, then the jobs one by one.
  They could only tap, type, scroll and look at the screen, and were told not to read code or guess addresses.
- Tester 3 also reported that Back failed from the privacy page. That was the test phone, not the app: the page opens in
  a new tab, and the phone couldn't show tabs.
