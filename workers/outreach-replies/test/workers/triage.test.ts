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

  it("labels an opt-out written only in a fresh subject", () => {
    expect(triage(input({ subject: "Unsubscribe", newText: "" }))).toBe("opt_out");
  });

  it("ignores the opt-out wording of our own quoted footer", () => {
    expect(triage(input({ newText: stripQuoted(QUOTED_FOOTER) }))).toBe("reply");
  });

  it("ignores our subject in a Re: subject", () => {
    expect(triage(input({ subject: "Re: no thanks needed", newText: "Tell me more" }))).toBe("reply");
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
