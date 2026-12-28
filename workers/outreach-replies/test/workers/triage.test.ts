import { describe, expect, it } from "vitest";

import { extractAddress, failedRecipient, htmlToText } from "../../src/parse";
import { makeSnippet, stripQuoted, triage, type TriageInput } from "../../src/triage";

function input(overrides: Partial<TriageInput> & { headerPairs?: [string, string][] } = {}): TriageInput {
  const { headerPairs = [], ...rest } = overrides;
  return {
    recipient: "zach@hello.autoshed.app",
    envelopeFrom: "owner@sitter.example",
    fromAddress: "owner@sitter.example",
    subject: "Re: When a holiday booking cancels, who gets the slot?",
    headers: new Map(headerPairs),
    newText: "We keep a list on paper and call people in order.",
    ...rest,
  };
}

const QUOTED_FOOTER = `Sounds useful, tell me more.

On Mon, Jan 5, 2027 at 9:02 AM Zach <zach@hello.autoshed.app>
wrote:
> Hi Paws Co,
> If it's not for you, reply "no thanks" and I won't write again.`;

describe("triage", () => {
  it("labels an ordinary answer as a reply", () => {
    expect(triage(input())).toBe("reply");
  });

  it.each(["No thanks.", "Please unsubscribe me", "remove us from your list", "Not interested", "please stop emailing me", "Don't email us again", "opt out"])(
    "labels %j as an opt-out",
    (newText) => {
      expect(triage(input({ newText }))).toBe("opt_out");
    },
  );

  it.each([
    "Leave me alone",
    "quit emailing me",
    "Please cease contacting us.",
    "Never contact me again",
    "Please do not email this address",
    "Do not contact this business again",
    "unsubcribe",
    "unsub",
    "unsuscribe please",
    "Please unsub me",
    "Hi Zach.\n\nLeave me alone.\n\nPat",
    "Got your note. Please never contact us again, thanks",
  ])("labels %j as an opt-out", (newText) => {
    expect(triage(input({ newText }))).toBe("opt_out");
  });

  it.each([
    "Clients never contact me before the first visit",
    "I quit emailing clients their lists, it took too long",
    "I leave clients alone while they sort",
    "Most people don't email this kind of list, they print it",
    "We never write to customers twice",
    "My clients leave me alone while I sort",
    "They quit messaging me once the job is booked",
    "Most people don't contact our business by email, they call",
    "I'd say the majority of my long term clients\nleave me alone while I sort, then we go through the keep pile.",
    "We found most of our regular customers\nquit messaging us once we had online booking.",
    "In my experience the brides and their planners generally\ndon't contact our business by email at all.",
    "I think my regular pet sitting clients\nnever contact me before the first visit, which is a shame.",
    "Please don't email this address, use hello@tidy.example instead. I'd love to hear more!",
    "please don't write to my email, text me at 614-555-0100",
    "Never email me the list, they just text it.",
    "It depends. Never contact us directly, they go through the wedding planner.",
    "Leave me alone with them for a day and I have notes on everything.",
    "I had to unsub from three apps already, so I use paper",
  ])("labels %j as a reply", (newText) => {
    expect(triage(input({ newText }))).toBe("reply");
  });

  it("labels an opt-out written only in a fresh subject", () => {
    expect(triage(input({ subject: "Unsubscribe", newText: "" }))).toBe("opt_out");
  });

  it("ignores the opt-out wording of our own quoted footer", () => {
    expect(triage(input({ newText: stripQuoted(QUOTED_FOOTER) }))).toBe("reply");
  });

  it("ignores our subject in a Re: subject", () => {
    expect(triage(input({ subject: "Re: no thanks needed", newText: "Tell me more" }))).toBe("reply");
  });

  // N5 (outreach comparison, 2026-12-21): "remove" counts only with me, us, my or a list nearby, and our own quoted
  // note or footer never counts, with or without ">" markers.
  describe("false opt-outs (N5)", () => {
    const FOOTER = `Zach Example
Autoshed · 100 Example Rd, Columbus OH
Reply "no thanks" and I won't write again.`;

    it.each(["Remove me from your list", "Please remove us", "please remove my email address", "Take this address off your mailing list, remove it", "I'd like to be removed", "unsubscribe", "Please remove.", "Remove", "remove this address", "Autoshed - not interested"])(
      "labels %j as an opt-out",
      (newText) => {
        expect(triage(input({ newText }))).toBe("opt_out");
      },
    );

    it.each([
      "Take me off your list",
      "please take us off this email list.",
      "Can you get me off your mailing list?",
      "Take my name off your list please",
      "take our email address off the list",
      "Take off your list",
      "Take me off, please.",
      "Take me off this",
      "take me off your emails",
      "Stop",
      "STOP.",
      "Please stop, thanks",
      "No more emails please",
      "Don\u2019t contact me",
      "Do not send me anything else",
      "Hi, please don't send us emails",
      "I don't want your emails",
      "We no longer wish to receive these messages",
      "I don\u2019t want to hear from you again",
      "I don't want any more emails",
      "I don't want more messages from you, thanks",
      "Don't send me any more emails.",
      "Please don't send us anymore",
      "Take me off all your emails",
    ])("labels %j as an opt-out", (newText) => {
      expect(triage(input({ newText }))).toBe("opt_out");
    });

    it.each([
      "We take the first name off our waiting list and call them",
      "When someone cancels we take them off the list",
      "Clients don't send us photos, we take them ourselves",
      "It would take me off the road for a day",
      "We stop taking bookings in December",
      "I don't want to miss a booking, tell me more",
      "I take us through the list every Monday",
      "We don't want more clients than we can handle, but tell me more",
      "Sounds good. No more emails back and forth, just call me",
      "Please don't send me attachments, just the link",
      "Don't send me the link yet, I'm on a job until Friday",
      "Don't send me messages before 9, I'm with clients",
      "I don't want more emails to manage, so this app sounds great",
      "We don't want more messages from clients to track, tell me more",
      "It would get us off the phone and onto email",
    ])("labels %j as a reply", (newText) => {
      expect(triage(input({ newText }))).toBe("reply");
    });

    it.each(["stop", "take me off", "no more emails", "remove", "please", "don't send me", "reply", "i don't want", "take"])(
      "stays fast on a long run of spaces or punctuation after %j",
      (start) => {
        for (const run of [" ", ".", "!", "-", ". ", ", ", " .", "\n", "\u00a0"]) {
          const began = performance.now();
          triage(input({ newText: `${start}${run.repeat(60_000 / run.length)}x` }));
          expect(performance.now() - began).toBeLessThan(500);
        }
      },
    );

    it.each(["We remove pet hair and stains before we start", "We usually remove the stains first, then photograph"])(
      "labels %j as a reply",
      (newText) => {
        expect(triage(input({ newText }))).toBe("reply");
      },
    );

    it("ignores our footer quoted without > markers", () => {
      const raw = `Before photos? Never thought of it.\n\n${FOOTER}`;
      expect(triage(input({ newText: stripQuoted(raw) }))).toBe("reply");
    });

    it("ignores our footer quoted with > markers, even if they reach triage", () => {
      const quoted = FOOTER.split("\n")
        .map((line) => `> ${line}`)
        .join("\n");
      expect(triage(input({ newText: `Before photos? Never thought of it.\n${quoted}` }))).toBe("reply");
      expect(triage(input({ newText: stripQuoted(`Before photos? Never thought of it.\n${quoted}`) }))).toBe("reply");
    });

    it("ignores our footer's opt-out line when a client folds it into one line", () => {
      const folded = `Sounds useful. Zach Example Autoshed · 100 Example Rd Reply “no thanks” and I won’t write again.`;
      expect(triage(input({ newText: folded }))).toBe("reply");
    });

    it("labels \"no thanks\" typed above the quoted footer as an opt-out", () => {
      expect(triage(input({ newText: stripQuoted(`No thanks\n\n${FOOTER}`) }))).toBe("opt_out");
      expect(triage(input({ newText: stripQuoted(`no thanks\n\nOn Mon, Jan 26, 2027 at 9:02 AM Zach wrote:\n> ${FOOTER}`) }))).toBe(
        "opt_out",
      );
    });

    it("ignores our quoted note's \"remove\" wording but not the contact's own", () => {
      const note = "> Hi Spotless Example team,\n> photos of what's already there before you start";
      expect(triage(input({ newText: `We remove the stains first.\n${note}` }))).toBe("reply");
      expect(triage(input({ newText: `Please remove us.\n${note}` }))).toBe("opt_out");
    });
  });

  it("labels mailer-daemon and postmaster senders as bounces", () => {
    expect(triage(input({ fromAddress: "mailer-daemon@googlemail.com", envelopeFrom: "" }))).toBe("bounce");
    expect(triage(input({ fromAddress: "postmaster@outlook.com" }))).toBe("bounce");
  });

  it("labels a delivery-status report as a bounce, whatever the sender", () => {
    const headers: [string, string][] = [["content-type", 'multipart/report; report-type=delivery-status; boundary="x"']];
    expect(triage(input({ fromAddress: "mail@isp.example", headerPairs: headers }))).toBe("bounce");
  });

  it("needs a null return path before trusting a failure subject", () => {
    expect(triage(input({ envelopeFrom: "", subject: "Undeliverable: hello" }))).toBe("bounce");
    expect(triage(input({ subject: "Undeliverable: hello" }))).toBe("reply");
  });

  it("labels auto-replies by header, subject or no-reply sender", () => {
    expect(triage(input({ headerPairs: [["auto-submitted", "auto-replied"]] }))).toBe("auto_reply");
    expect(triage(input({ headerPairs: [["auto-submitted", "no"]] }))).toBe("reply");
    expect(triage(input({ headerPairs: [["x-autoreply", "yes"]] }))).toBe("auto_reply");
    expect(triage(input({ headerPairs: [["precedence", "bulk"]] }))).toBe("auto_reply");
    expect(triage(input({ subject: "Out of Office: back Jan 12" }))).toBe("auto_reply");
    expect(triage(input({ subject: "Automatic reply: hello" }))).toBe("auto_reply");
    expect(triage(input({ fromAddress: "no-reply@booking.example" }))).toBe("auto_reply");
  });

  it("puts an auto-reply ahead of opt-out words in it", () => {
    expect(triage(input({ subject: "Out of office", newText: "To unsubscribe from our newsletter..." }))).toBe("auto_reply");
  });

  it("labels mail to dmarc@ as a report", () => {
    expect(triage(input({ recipient: "dmarc@hello.autoshed.app", fromAddress: "noreply-dmarc-support@google.com" }))).toBe("report");
  });
});

describe("stripQuoted", () => {
  it("cuts a wrapped Gmail attribution and quoted lines", () => {
    expect(stripQuoted(QUOTED_FOOTER)).toBe("Sounds useful, tell me more.");
  });

  it("keeps an answer typed under the quoted note", () => {
    const quote = 'On Tue, Dec 29, 2026 at 9:03 AM Zach <zach@hello.autoshed.app> wrote:\n> Hi,\n> Reply "no thanks" and I won\'t write again.\n';
    expect(stripQuoted(`${quote}\nNo thanks`)).toBe("No thanks");
    expect(triage(input({ newText: stripQuoted(`${quote}\nNo thanks`) }))).toBe("opt_out");
    // Nothing of their own, or a quote with no markers: we can't tell their words from ours, so none.
    expect(stripQuoted(quote)).toBe("");
    expect(stripQuoted("On Tue, Dec 29, 2026 Zach wrote:\nHi,\nLast note from me.")).toBe("");
    // Our footer, wrapped by their mail app so that its last line lost the mark.
    const wrapped = '> Autoshed · 1 Made Up St, Columbus, OH 43000 Reply\n"no thanks" and I won\'t write again.\n';
    expect(triage(input({ newText: stripQuoted(`On Tue, Dec 29, 2026 Zach wrote:\n${wrapped}\nYes please`) }))).toBe("reply");
    // An older, unmarked thread below their answer isn't theirs either.
    expect(stripQuoted(`${quote}\nYes please\n\nOn Mon, Dec 28, 2026 Zach wrote:\nIf not, no thanks is fine`)).toBe("Yes please");
    // An answer above the quote is still cut there.
    expect(stripQuoted(`Sure\n${quote}\nSent from my phone`)).toBe("Sure");
  });

  it("cuts an Outlook header block", () => {
    const text = "Yes please.\r\n\r\nFrom: Zach <zach@hello.autoshed.app>\r\nSent: Monday\r\nSubject: hi\r\nno thanks";
    expect(stripQuoted(text)).toBe("Yes please.");
  });

  it("cuts an Original Message separator", () => {
    expect(stripQuoted("Sure\n-----Original Message-----\nunsubscribe")).toBe("Sure");
  });
});

describe("helpers", () => {
  it("makes a one-line snippet with an ellipsis", () => {
    expect(makeSnippet("a\n\n b   c")).toBe("a b c");
    expect(makeSnippet("x".repeat(300), 10)).toBe(`${"x".repeat(9)}…`);
  });

  it("extracts the From address", () => {
    expect(extractAddress('"Paws & Co" <Owner@Sitter.Example>')).toBe("owner@sitter.example");
    expect(extractAddress("owner@sitter.example")).toBe("owner@sitter.example");
    expect(extractAddress("undisclosed")).toBeNull();
  });

  it("finds the failed recipient in a delivery report", () => {
    expect(failedRecipient(new Map([["x-failed-recipients", "Gone@Sitter.Example"]]), "")).toBe("gone@sitter.example");
    expect(failedRecipient(new Map(), "Reporting-MTA: dns; mx\r\nFinal-Recipient: rfc822; gone@sitter.example\r\nAction: failed")).toBe(
      "gone@sitter.example",
    );
    expect(failedRecipient(new Map(), "nothing here")).toBeNull();
  });

  it("turns HTML into text without the quoted part", () => {
    const html = '<div>Yes, <b>please</b>&nbsp;send it</div><div class="gmail_quote">On Mon ... wrote: no thanks</div>';
    expect(htmlToText(html).replace(/\s+/g, " ").trim()).toBe("Yes, please send it");
  });
});
