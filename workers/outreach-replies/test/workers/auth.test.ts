import { describe, expect, it } from "vitest";

import { authenticateSender, parseAuthenticationResults } from "../../src/auth";

function raw(...headerLines: string[]): string {
  return [...headerLines, "Subject: hi", "", "body"].join("\r\n");
}

const CF = "Authentication-Results: mx.cloudflare.net;";

describe("authenticateSender", () => {
  it("verifies a DMARC pass for the From domain", () => {
    const result = authenticateSender(
      raw(`${CF} spf=pass smtp.mailfrom=pawsco.example; dkim=pass header.d=pawsco.example; dmarc=pass header.from=pawsco.example`, "From: Pat <pat@pawsco.example>"),
      "pat@pawsco.example",
    );
    expect(result).toEqual({ verified: true, reason: "dmarc=pass" });
  });

  it("verifies the docs' simplified form with no properties", () => {
    expect(authenticateSender(raw(`${CF} spf=pass; dkim=pass; dmarc=pass`, "From: pat@pawsco.example"), "pat@pawsco.example").verified).toBe(true);
  });

  it("verifies an aligned DKIM pass when the domain has no DMARC record", () => {
    const result = authenticateSender(
      raw(`${CF} spf=pass smtp.mailfrom=x.example; dkim=pass header.d=pawsco.example; dmarc=none header.from=mail.pawsco.example`, "From: pat@mail.pawsco.example"),
      "pat@mail.pawsco.example",
    );
    expect(result).toEqual({ verified: true, reason: "dkim=pass aligned" });
  });

  it("handles comments, folding and case", () => {
    const result = authenticateSender(
      raw("authentication-results: MX.CLOUDFLARE.NET (cf);\r\n\tspf=fail (not allowed);\r\n dmarc=PASS (p=none) header.from=PawsCo.example", "From: pat@pawsco.example"),
      "pat@pawsco.example",
    );
    expect(result.verified).toBe(true);
  });

  it.each([
    ["no Authentication-Results", raw("From: pat@pawsco.example"), "no authentication-results"],
    ["another authserv-id", raw("Authentication-Results: mx.google.com; dmarc=pass header.from=pawsco.example", "From: pat@pawsco.example"), "not from cloudflare"],
    ["DMARC fail with SPF pass for another domain", raw(`${CF} spf=pass smtp.mailfrom=evil.example; dkim=none; dmarc=fail header.from=pawsco.example`, "From: pat@pawsco.example"), "no aligned"],
    ["DMARC pass for a different header.from", raw(`${CF} dmarc=pass header.from=evil.example`, "From: pat@pawsco.example"), "no aligned"],
    ["DKIM pass for an unrelated domain", raw(`${CF} dkim=pass header.d=evil.example; dmarc=none`, "From: pat@pawsco.example"), "no aligned"],
    ["DKIM pass for a look-alike suffix", raw(`${CF} dkim=pass header.d=sco.example; dmarc=none`, "From: pat@pawsco.example"), "no aligned"],
    ["DKIM pass signed by a bare TLD", raw(`${CF} dkim=pass header.d=example; dmarc=none`, "From: pat@pawsco.example"), "no aligned"],
    ["two From fields", raw(`${CF} dmarc=pass header.from=evil.example`, "From: x@evil.example", "From: pat@pawsco.example"), "not unique"],
    ["a From with several addresses", raw(`${CF} dmarc=pass`, "From: pat@pawsco.example, x@evil.example"), "several addresses"],
    ["an unparsable field", raw(`${CF} this is not a result`, "From: pat@pawsco.example"), "unparsable"],
  ])("does not verify %s", (_name, message, reason) => {
    const result = authenticateSender(message, "pat@pawsco.example");
    expect(result.verified).toBe(false);
    expect(result.reason).toContain(reason);
  });

  // The field repeats the envelope address, which the sender chooses.
  describe("a field that can be read in more than one way", () => {
    const FAIL = "dmarc=fail header.from=pawsco.example";
    it.each([
      ["a quoted local part with an escaped quote", String.raw`spf=pass smtp.mailfrom="a\"; dmarc=pass header.from=pawsco.example \""@evil.example; ${FAIL}`],
      ["a parenthesis that ends a comment early", `spf=pass (domain of "a) ; dmarc=pass header.from=pawsco.example (b"@evil.example ok) smtp.mailfrom=evil.example; ${FAIL}`],
      ["the same without quotes", `spf=pass (domain of a) ; dmarc=pass header.from=pawsco.example ; x=y b@evil.example ok) smtp.mailfrom=evil.example; ${FAIL}`],
      ["two DMARC results, the pass first", `dmarc=pass header.from=pawsco.example; ${FAIL}`],
      ["two DMARC results, the pass last", `${FAIL}; dmarc=pass header.from=pawsco.example`],
      ["an aligned DKIM pass beside a DMARC failure", `dkim=pass header.d=pawsco.example; ${FAIL}`],
    ])("does not verify %s", (_name, results) => {
      expect(authenticateSender(raw(`${CF} ${results}`, "From: pat@pawsco.example"), "pat@pawsco.example").verified).toBe(false);
    });

    it("does not verify an envelope address that needs quoting, whatever the field says", () => {
      const message = raw(`${CF} dmarc=pass header.from=pawsco.example`, "From: pat@pawsco.example");
      expect(authenticateSender(message, "pat@pawsco.example", '"a;b"@evil.example').verified).toBe(false);
      expect(authenticateSender(message, "pat@pawsco.example", "a;b@evil.example").verified).toBe(false);
    });

    it.each(["", "pat@pawsco.example", "bounces+12=ab.c-d@mail.pawsco.example", "o'neil@pawsco.example", "SRS0=Ab/1=XY=pawsco.example=pat@fwd.example"])(
      "still verifies ordinary mail with the envelope address %j",
      (envelopeFrom) => {
        const field = `${CF} spf=pass (mx.cloudflare.net: domain of ${envelopeFrom || "mx.example"} designates 192.0.2.1 as permitted sender) smtp.mailfrom=${envelopeFrom}; dkim=pass header.d=pawsco.example header.s=s1 header.b=a/b+c=; dmarc=pass header.from=pawsco.example policy.dmarc=reject`;
        const message = raw(field, "From: pat@pawsco.example");
        expect(authenticateSender(message, "pat@pawsco.example", envelopeFrom).verified).toBe(true);
      },
    );
  });

  it("accepts a display name that repeats the address", () => {
    const message = raw(`${CF} dmarc=pass header.from=pawsco.example`, 'From: "Pat@PawsCo.example" <pat@pawsco.example>');
    expect(authenticateSender(message, "pat@pawsco.example").verified).toBe(true);
  });

  it("does not join a folded line to the field above a malformed line", () => {
    const message = raw(`${CF} dmarc=fail header.from=pawsco.example`, "garbage line", " ; dmarc=pass", "From: pat@pawsco.example");
    expect(authenticateSender(message, "pat@pawsco.example").verified).toBe(false);
  });

  it("uses only the first Authentication-Results field: a forged one below Cloudflare's is ignored", () => {
    const result = authenticateSender(
      raw(`${CF} spf=fail; dkim=none; dmarc=fail header.from=pawsco.example`, `${CF} dmarc=pass header.from=pawsco.example`, "From: pat@pawsco.example"),
      "pat@pawsco.example",
    );
    expect(result.verified).toBe(false);
  });

  it("does not trust a forged Cloudflare field when it is not the first", () => {
    const result = authenticateSender(
      raw("Authentication-Results: mx.other.example; dmarc=fail", `${CF} dmarc=pass header.from=pawsco.example`, "From: pat@pawsco.example"),
      "pat@pawsco.example",
    );
    expect(result.verified).toBe(false);
  });

  it("ignores Authentication-Results text in the body", () => {
    const message = ["From: pat@pawsco.example", "Subject: hi", "", `${CF} dmarc=pass header.from=pawsco.example`].join("\r\n");
    expect(authenticateSender(message, "pat@pawsco.example").verified).toBe(false);
  });
});

describe("parseAuthenticationResults", () => {
  it("reads the authserv-id, a version and quoted properties", () => {
    const parsed = parseAuthenticationResults('mx.cloudflare.net 1; dkim=pass header.d="pawsco.example" header.s=s1');
    expect(parsed?.authservId).toBe("mx.cloudflare.net");
    expect(parsed?.results[0]?.props.get("header.d")).toBe("pawsco.example");
  });

  it("accepts 'none'", () => {
    expect(parseAuthenticationResults("mx.cloudflare.net; none")?.results).toEqual([]);
  });
});
