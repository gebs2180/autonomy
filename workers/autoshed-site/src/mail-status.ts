/**
 * Whether Resend accepts the lab's mail key, as the shared mail Worker reports it (../autoshed-mail/README.md). That
 * Worker has no public address and asks Resend at most once every ten minutes, however often this page is read.
 */
export type KeyStatus = "ok" | "refused" | "unknown";

/** The mail Worker's MailStatus entrypoint, as this Worker uses it. Its code isn't installed here, so no types come with it. */
interface MailStatus {
  keyStatus(): Promise<unknown>;
}

/** The three words are all this Worker ever repeats: any other answer, or none, is "unknown". */
export async function mailKeyStatus(binding: unknown): Promise<KeyStatus> {
  try {
    const status = await (binding as MailStatus).keyStatus();
    return status === "ok" || status === "refused" ? status : "unknown";
  } catch (error) {
    console.error("mail status failed", error instanceof Error ? error.message : String(error));
    return "unknown";
  }
}
