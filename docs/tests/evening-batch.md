# Laying out a day's notes the evening before

`scripts/evening-batch.mjs` checks who may be written to on the next sending day and lays out each note, with its send
time, for Zach to paste into Gmail and schedule. It sends nothing and has no access to Gmail
([decisions](../decisions.md), 2026-12-24). Dates are in the [send schedule](schedule.md) and the rules in the
[envelope template](envelope-template.md).

If something is missing, old or doesn't add up, it stops, says why and saves nothing.

## Each evening before a sending day

Sending days are Monday to Friday except federal holidays. First notes go only Tuesday to Thursday.

1. **Update the log.** Open `sends.csv` in Notepad, not Excel, which can change the dates.
   - Paste in the rows from the bottom of the last batch's sheet. Change `sent` to `failed` for any note that didn't go.
   - Add a row for anything else sent by hand from the mailbox under a test.
   - Fill in `reply_class` for every reply, bounce and complaint so far. A note that bounced did go, so its status stays
     `sent`. An away message is `ooo` or `auto`, even if the export calls it a reply. If someone answered from
     another address, put that address in the row's `notes`.
2. **Get the latest code and approved texts.**

   ```powershell
   git -C C:\Users\chief\projects\autonomy pull --ff-only
   ```

3. **Record the sends in the reply database.** Later replies and bounces are then tied to their note. One that arrives
   before its note is recorded still shows in step 5's export, but the digest doesn't count it for the test. Do the
   whole log each time; rows already there are skipped. Before the first real batch the log is empty, so run only the
   `cd`.

   ```powershell
   cd C:\Users\chief\projects\autonomy\workers\outreach-replies
   ```

   ```powershell
   cmd /c "node scripts\record-sends.mjs C:\Users\chief\projects\autoshed-private\sends.csv > sends-batch.sql"
   ```

   ```powershell
   npx.cmd wrangler d1 execute DB --remote --env production --file sends-batch.sql
   ```

4. **Check that every address's domain takes mail** ([why](../guards.md#outreach-domain-check)).

   ```powershell
   node C:\Users\chief\projects\autonomy\scripts\check-domains.mjs C:\Users\chief\projects\autoshed-private\outreach-contacts.csv
   ```

   For each address listed as no mail, change `approved` to `no` in `outreach-contacts.csv`. Run it again for any that
   failed. Stand-ins ending in `.invalid` are always listed; leave those.
5. **Export the suppression list and replies.** Run it in the same folder as step 3. The export is good for an hour.

   ```powershell
   npx.cmd wrangler d1 execute DB --remote --env production --json --command "SELECT 'exported' AS kind, '' AS email, '' AS detail, unixepoch()*1000 AS at UNION ALL SELECT 'suppression', email, reason, created_at FROM suppression UNION ALL SELECT 'reply', COALESCE(contact_email, from_address), label, received_at FROM inbound_message WHERE label IN ('reply','opt_out','bounce','auto_reply')" | Out-File -Encoding utf8 C:\Users\chief\projects\autoshed-private\suppression.json
   ```

6. **Check the day.** This saves nothing. It asks whether every send is logged, how many replies wait for your answer,
   and how many were angry or confused.

   ```powershell
   node C:\Users\chief\projects\autonomy\scripts\evening-batch.mjs C:\Users\chief\projects\autoshed-private --check
   ```

   For each follow-up 1 held for having no invite link, make that organizer's invite on Bowerkeep's `/admin` and put
   the link in the `notes` of their first note's row in `sends.csv`. The envelope says to make it that morning;
   scheduling means making it the evening before.
7. **Lay out the batch.**

   ```powershell
   node C:\Users\chief\projects\autonomy\scripts\evening-batch.mjs C:\Users\chief\projects\autoshed-private
   ```

8. **Open the sheet.** The last line printed is its path, `batch-` and the date, in `autoshed-private`.
9. **Schedule each note in Gmail** at the time shown, with the arrow beside Send. For a first note, open the business's
   site first and check that the opener is still true. A note marked FORM is one you submit yourself on their site.

**After that, nothing checks again.** If a reply, opt-out or bounce arrives before a note goes, delete that person's
note from Gmail's Scheduled folder yourself. Look at the inbox once before 9 AM on the sending day.

## Changing a batch already laid out

Delete every note still in Gmail's Scheduled folder, then:

```powershell
node C:\Users\chief\projects\autonomy\scripts\evening-batch.mjs C:\Users\chief\projects\autoshed-private --replace
```

It lays the batch out again for the next business day. For a batch on the same day, add that day's date after the
folder; times start 15 minutes from now.

## What it checks

- **Day and hours.** First notes from 9 AM to noon, Tuesday to Thursday. Follow-ups after them until 4 PM, or from 9 AM
  on a day without first notes. All times are Eastern, daylight saving included.
- **Pace.** One note at a time, 10 to 20 minutes apart, each gap picked at random. On a full day of 15 first
  notes, usually 14 or 15 fit before noon; any left over waits for the next sending day.
- **Caps.** 30 sends and 15 first notes a day for the mailbox, or 5 first notes a day in its first sending week. Notes
  already logged that day count, whichever test they belong to. Follow-ups go first.
- **The first 30.** No more than 30 first notes in all, bounced ones counted, and none from Wed Jan 6 on, until
  `more_than_30_approved` holds the date of Zach's new yes. Follow-ups to those already written to still go.
- **Who.** Nobody at a business that opted out or replied, whichever of its addresses that came from; no address that
  bounced; and nobody contacted before in any test. A reply the log doesn't show yet holds that business.
- **Loose ends.** A bounce the log doesn't show stops the whole batch. A reply from an address that matches no contact
  is pointed out for three weeks, and an opt-out until the log names it.
- **Stops and pauses.** Complaints, bounces, the 30-note checkpoint, 15 unanswered forms, 2 angry replies, more than 5
  replies waiting, or one waiting 2 business days.
- **Text.** The approved envelope as it is on `main`, with every field filled and the postal address in it. No link in a
  first note or follow-up 2, and exactly one on `autoshed.app` in follow-up 1.
- **Never twice.** `planned.csv` records what was laid out. Until each of those notes is in the log, there is no next
  batch.

## What it can't check

- Whether an opener is still true, or was changed after approval.
- Anything that happens between scheduling a note and Gmail sending it.
- Whether the log is complete. It asks, and believes the answer.
- The cleaners' envelope: its subjects differ by trade, so the checker refuses it. That test needs a change here first.

## Files in the private folder

All in `C:\Users\chief\projects\autoshed-private`, never in this repo. The main session makes the first two before the
first batch; the checker writes `planned.csv` and the sheets.

**`outreach-contacts.csv`**: one row per contact, in sending order. `approved` is `yes` only for a contact and opener
that have been approved. `channel` is `email` or `form`; a form with no address gets a stand-in such as
`form@org-012.invalid`.

```csv
test_id,row,contact_email,business,city,first_name,opener,channel,approved
2026-12-organizer-ledger,1,hello@tidy.example,Tidy Example,Dayton,,You organize homes around {city}.,email,yes
```

**`outreach-settings.json`**: tests in the order they send. Dates are `YYYY-MM-DD`, or `null` until they happen.

```json
{
  "sender": "First Last",
  "postal_address": "1 Example St, Columbus, OH 43000",
  "tests": [
    {
      "test_id": "2026-12-organizer-ledger",
      "envelope": "docs/tests/2026-12-organizer-ledger-envelope.md",
      "seed_test_passed": null,
      "places_taken": false,
      "checkpoint_cleared": null
    }
  ],
  "more_than_30_approved": null
}
```

- `seed_test_passed`: the day the test's [seed test](outreach-o1-setup-checklist.md#10-seed-test-four-mailboxes) passed.
- `places_taken`: `true` once ten organizers have accounts, so follow-up 1 is the "places are taken" text.
- `checkpoint_cleared`: the day Zach decided the test goes on after 30 notes with no reply.

**`sends.csv`**: the [send log](envelope-template.md#send-log-private). This makes an empty one if there is none yet:

```powershell
$f='C:\Users\chief\projects\autoshed-private\sends.csv'; if (-not (Test-Path $f)) { 'test_id,contact_email,business,template,sent_at,edited,notes,channel,route,subject,opener,send_slot,touch,reply_class,interest,answer_letter,signed_up,status' | Out-File -Encoding utf8 $f }
```

## Trial before the first real batch

On Mon Dec 28, once the seed test has passed, with inboxes Zach owns and no real contact:

1. The main session makes `autoshed-private\trial`, with the same files and Zach's own addresses as the contacts.
2. Do step 5 above, in the folder step 3 opens, then copy the export into the trial folder:

   ```powershell
   Copy-Item C:\Users\chief\projects\autoshed-private\suppression.json C:\Users\chief\projects\autoshed-private\trial\suppression.json
   ```

3. Lay out the trial batch:

   ```powershell
   node C:\Users\chief\projects\autonomy\scripts\evening-batch.mjs C:\Users\chief\projects\autoshed-private\trial
   ```

4. Schedule one note from its sheet for 10 minutes ahead instead of the time shown. Check that it arrives with the
   line breaks and address right. Schedule a second, delete it from the Scheduled folder and check that it never comes.
