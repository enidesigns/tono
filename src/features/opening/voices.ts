// The four voices and every line the opening screen shows in them. Written by hand, so it costs nothing to run.
export const VOICES = ["warm", "professional", "direct", "detailed"] as const;
export type Voice = (typeof VOICES)[number];

export interface VoiceLines {
  name: string;
  failed: { title: string; body: string; main: string; other: string };
  paid: string;
  seen: string;
  saved: string;
  online: string;
  added: string;
  reminder: { title: string; body: string };
  remove: { title: string; body: string; main: string; other: string };
}

export const LINES: Record<Voice, VoiceLines> = {
  warm: {
    name: "Warm",
    failed: {
      title: "We couldn’t take your payment",
      body: "Our connection dropped, so it’s not you. Nothing’s left your account. Give it another go?",
      main: "Try again",
      other: "I’ll do it later",
    },
    paid: "You’ve been paid!",
    seen: "Bisi’s had a look",
    saved: "Your draft’s safe with us",
    online: "And we’re back online",
    added: "Say hi to your new client",
    reminder: { title: "Friday’s nearly here", body: "Bisi’s invoice is due soon. Want us to send a friendly nudge?" },
    remove: { title: "Want to delete this draft?", body: "You won’t be able to get it back.", main: "Delete it", other: "Keep it" },
  },
  professional: {
    name: "Professional",
    failed: {
      title: "Payment unsuccessful",
      body: "Your payment could not be completed because the connection was lost. Your account has not been charged.",
      main: "Retry payment",
      other: "Cancel",
    },
    paid: "Payment received",
    seen: "Invoice viewed",
    saved: "Draft saved",
    online: "Connection restored",
    added: "Client added",
    reminder: { title: "Invoice due Friday", body: "Invoice 014 is due in two days. You can send Bisi a reminder." },
    remove: { title: "Delete this draft?", body: "This action cannot be undone.", main: "Delete draft", other: "Cancel" },
  },
  direct: {
    name: "Direct",
    failed: { title: "Not paid", body: "Connection lost. No charge.", main: "Retry", other: "Cancel" },
    paid: "Paid",
    seen: "Seen",
    saved: "Saved",
    online: "Back online",
    added: "Client added",
    reminder: { title: "Due Friday", body: "Remind Bisi?" },
    remove: { title: "Delete draft?", body: "This is permanent.", main: "Delete", other: "Keep" },
  },
  detailed: {
    name: "Detailed",
    failed: {
      title: "Your payment did not go through",
      body: "The connection dropped before your payment reached the bank, so no money has left your account. The invoice stays open until Friday.",
      main: "Try the payment again",
      other: "Go back",
    },
    paid: "Bisi paid you for the logo",
    seen: "Bisi opened invoice 014",
    saved: "Draft saved to this phone",
    online: "Online, and up to date",
    added: "Leo is now in your clients",
    reminder: { title: "Invoice 014 is due on Friday", body: "Bisi still owes $850. We can email a reminder on Thursday at 9 AM." },
    remove: { title: "Delete draft 015 for good?", body: "It leaves this phone and your account.", main: "Delete the draft", other: "Keep the draft" },
  },
};
