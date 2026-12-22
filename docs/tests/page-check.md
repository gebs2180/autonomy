# Page check: headline and blind test

Every demand-test landing page gets this check before any outreach goes out, after the page is live and before the
notes are sent (Zach, 2026-12-09). It catches the page that says nothing a buyer would recognise, and the page that
looks like every other generated page. It takes about ten minutes and needs no tools beyond a screenshot and a fresh
agent.

Record the result in the test's pre-send check (for Bowerkeep, `2026-12-tallybin-validation.md`) or in its test plan's
"Before anything is sent" list.

## 1. Headline against the brief

1. Copy the brief's one-line problem: the **Problem** line, in the buyer's words where the brief quotes them.
2. Copy the page's h1 and the sentence under it.
3. Check:
   - The headline names the same problem, not a feature or a category ("a tool for organizers").
   - It uses the buyer's own nouns (bins, returns, slots, regulars), not ours (ledger, workflow, platform).
   - Swap test: replace the niche's nouns with another niche's. If the headline still reads as true, it's too generic.

## 2. Blind test

The session that built or wrote the page is not the judge. A fresh agent (a subagent with no other context) sees only
a screenshot of the page as a recipient first sees it: the same crop that goes in the note, if one does.

Prompt, with nothing else attached:

> Read the image at `<path>`. Look only at that image: do not open any other file, search the web, or look at any
> repository. Answer each question in one or two sentences, from the image alone:
> 1. What kind of business or product is this?
> 2. Who is it for?
> 3. What would you expect it to cost?
> 4. What is the one thing you'd remember about it?
> 5. Does anything look generic, templated, or like a default AI-generated page? Be specific about which elements.
> 6. Would you trust it enough to type in your business email? Why or why not?
> Be blunt; this is a test of whether the page communicates on its own.

**Pass:** answers 1 and 2 match the brief's buyer and problem, and answer 4 is the brief's problem, not a design
detail.

**Fix before sending:** a wrong buyer or problem in 1, 2 or 4, or a "no" in 6. Generic elements named in 5 are
fixed when cheap (a stock icon, a placeholder phrase); a page that is all template is a note for the template, not a
reason to hold the test.

**Don't:** chase "unique". The aim is a page that's specific to the buyer's problem, not one that's unusual. Brand
work (logo, palette, brand book) waits until an app has passed its demand test.

## 3. Critique round

The blind test says whether a page passes; this round makes it better. Run it while building the page, before the
blind test.

1. A fresh agent sees full-page screenshots, phone and desktop, and the brief's Problem line. Ask it to critique the
   page like a picky buyer and name the three weakest things, worst first, each with where it is.
2. The build session checks each point, fixes the ones that hold, and takes new screenshots. Approved copy, prices
   and claims don't change here: send those points to the main session.
3. Repeat once if something serious is left. Two rounds at most, then the blind test.
4. Report what is still weak and what couldn't be checked.

## Source

The critique round is adapted from Anthropic's guide "Getting the most out of Opus 5.6" (claude.dev, 2026-12-21).
The rest is adapted from rules 1 and 5 of a design article (Tobi, "How to Make Claude Brand Like a Real Designer", X,
2026-12-08): write the one sentence first, and test the result on a fresh chat that sees only the image.
