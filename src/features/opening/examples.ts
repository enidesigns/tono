// Four example apps, written by hand in all four voices, so trying them is instant and free.
import type { AppExample, Lines, Voice } from "./types";

export const EXAMPLE_IDS = ["food", "invoices", "taxi", "gym"] as const;
export type ExampleId = (typeof EXAMPLE_IDS)[number];

export const EXAMPLES: Record<ExampleId, AppExample & { lines: Record<Voice, Lines> }> = {
  food: {
    label: "Food",
    icon: "hamburger",
    brand: "yum",
    card: { title: "Order 207", note: "Smash Corner, 2 burgers", end: "$24" },
    rows: [
      { icon: "ok", end: "7:02 PM" },
      { icon: "clock", end: "25 min" },
      { icon: "gift", end: "-$5" },
      { icon: "pizza", end: "Tue" },
    ],
    lines: {
      warm: {
        failed: { title: "Smash Corner just closed", body: "Sorry, they shut before we could place your order. You haven’t been charged. Want to see who’s still cooking?", main: "Find another", other: "Not hungry now" },
        rows: ["We’ve got your order", "Burgers are on the grill", "Here’s $5 off, on us", "Fancy that pizza again?"],
        reminder: { title: "Dinner’s nearly there", body: "Tunde’s two minutes away with your burgers." },
        remove: { title: "Want to empty your basket?", body: "You’ll have to pick it all again." },
      },
      professional: {
        failed: { title: "Order not placed", body: "The restaurant has closed for the evening. Your card has not been charged. Please choose another restaurant.", main: "View restaurants", other: "Cancel" },
        rows: ["Order confirmed", "Order in preparation", "A $5 discount was applied", "Reorder a previous meal"],
        reminder: { title: "Your courier is nearby", body: "Your order will arrive in two minutes." },
        remove: { title: "Empty your basket?", body: "All items will be removed." },
      },
      direct: {
        failed: { title: "Kitchen closed", body: "No order. No charge.", main: "Pick another", other: "Cancel" },
        rows: ["Order in", "Cooking", "$5 off", "Pizza again?"],
        reminder: { title: "2 minutes away", body: "Meet Tunde outside." },
        remove: { title: "Empty basket?", body: "2 burgers go." },
      },
      detailed: {
        failed: { title: "Your order was not placed", body: "Smash Corner closed at 7 PM, just before your order reached them, so your card was not charged. Three other burger places near you are open until 10.", main: "See what is open", other: "Go back" },
        rows: ["They have your order", "Burgers ready in 25 min", "$5 off until Sunday", "Reorder Tuesday’s pizza"],
        reminder: { title: "Tunde is two minutes away", body: "He is on a red bike and will call when he is at your gate." },
        remove: { title: "Remove both burgers?", body: "Your basket will be empty. Your $5 off stays." },
      },
    },
  },
  invoices: {
    label: "Invoices",
    icon: "money-bag",
    brand: "paidly",
    card: { title: "Invoice 014", note: "Bisi’s Studio, due Friday", end: "$850" },
    rows: [
      { icon: "ok", end: "+$600" },
      { icon: "visible", end: "9:31 AM" },
      { icon: "edit", end: "9:20 AM" },
      { icon: "add-user-male", end: "Mon" },
    ],
    lines: {
      warm: {
        failed: { title: "We couldn’t take your payment", body: "Our connection dropped, so it’s not you. Nothing’s left your account. Give it another go?", main: "Try again", other: "I’ll do it later" },
        rows: ["You’ve been paid", "Bisi’s had a look", "Your draft’s safe", "Say hi to your new client"],
        reminder: { title: "Friday’s nearly here", body: "Want us to send Bisi a friendly nudge?" },
        remove: { title: "Want to delete this draft?", body: "You won’t be able to get it back." },
      },
      professional: {
        failed: { title: "Payment unsuccessful", body: "Your payment could not be completed because the connection was lost. Your account has not been charged.", main: "Retry payment", other: "Cancel" },
        rows: ["Payment received", "Invoice viewed", "Draft saved", "Client added"],
        reminder: { title: "Invoice due Friday", body: "You can send Bisi a payment reminder." },
        remove: { title: "Delete this draft?", body: "This action cannot be undone." },
      },
      direct: {
        failed: { title: "Not paid", body: "Connection lost. No charge.", main: "Retry", other: "Cancel" },
        rows: ["Paid", "Seen", "Saved", "Client added"],
        reminder: { title: "Due Friday", body: "Remind Bisi?" },
        remove: { title: "Delete draft?", body: "This is permanent." },
      },
      detailed: {
        failed: { title: "Your payment did not go through", body: "The connection dropped before your payment reached the bank, so no money has left your account. The invoice stays open until Friday.", main: "Try the payment again", other: "Go back" },
        rows: ["Bisi paid for the logo", "Bisi opened invoice 014", "Draft saved on phone", "Leo is now in your clients"],
        reminder: { title: "Invoice 014 is due Friday", body: "Bisi still owes $850. We can email a reminder on Thursday." },
        remove: { title: "Delete draft 015 for good?", body: "It leaves this phone and your account." },
      },
    },
  },
  taxi: {
    label: "Rides",
    icon: "taxi",
    brand: "hopin",
    card: { title: "Ride to the airport", note: "Silver Toyota, KJA 402", end: "$31" },
    rows: [
      { icon: "ok", end: "5:40 AM" },
      { icon: "bank-card-back-side", end: "$31" },
      { icon: "airplane-take-off", end: "8:15 AM" },
      { icon: "home", end: "Sun" },
    ],
    lines: {
      warm: {
        failed: { title: "Your driver had to cancel", body: "Sorry about that. You won’t pay a thing, and there’s another car just four minutes away. Shall we grab it?", main: "Yes, book it", other: "I’ll wait" },
        rows: ["Your ride’s booked", "We’ve got the fare sorted", "You’ll make your flight", "Need a lift home?"],
        reminder: { title: "Femi’s outside", body: "He’ll wait five minutes, so no rush." },
        remove: { title: "Want to cancel this ride?", body: "It’s free if you do it now." },
      },
      professional: {
        failed: { title: "Ride cancelled by driver", body: "Your driver is no longer available. You have not been charged. Another car can reach you in four minutes.", main: "Book next car", other: "Cancel" },
        rows: ["Ride confirmed", "Payment authorised", "Arriving on schedule", "Schedule a return ride"],
        reminder: { title: "Your driver has arrived", body: "Please meet your driver within five minutes." },
        remove: { title: "Cancel this ride?", body: "No cancellation fee applies." },
      },
      direct: {
        failed: { title: "Driver cancelled", body: "Next car: 4 min. No charge.", main: "Book it", other: "Wait" },
        rows: ["Booked", "Fare held", "On time", "Ride home?"],
        reminder: { title: "Femi’s here", body: "Leaves in 5 min." },
        remove: { title: "Cancel ride?", body: "No fee." },
      },
      detailed: {
        failed: { title: "Your driver cancelled the ride", body: "Femi’s car has a flat tyre, so he cannot reach you. You have not been charged. The next car is four minutes away and you will still make your 8:15 flight.", main: "Book the next car", other: "Go back" },
        rows: ["Femi comes at 5:40", "$31 held until you arrive", "You arrive at 6:25", "Book Sunday’s ride home"],
        reminder: { title: "Femi is at your gate", body: "Look for a silver Toyota, KJA 402. He can wait until 5:45." },
        remove: { title: "Cancel your airport ride?", body: "It is free until 5:30, then it costs $5." },
      },
    },
  },
  gym: {
    label: "Fitness",
    icon: "dumbbell",
    brand: "strong",
    card: { title: "Leg day", note: "With Coach Ada, 45 min", end: "6 PM" },
    rows: [
      { icon: "ok", end: "Mon" },
      { icon: "like", end: "128 bpm" },
      { icon: "calendar", end: "6 PM" },
      { icon: "gift", end: "Day 7" },
    ],
    lines: {
      warm: {
        failed: { title: "We lost your last set", body: "Your phone went offline for a moment. Everything before it is safe. Can you remember how many you did?", main: "Add it back", other: "Skip it" },
        rows: ["Monday’s done, nice work", "Your heart’s stronger", "We’ve saved your spot", "A whole week, wow"],
        reminder: { title: "Leg day’s in an hour", body: "Ada’s expecting you. Don’t forget your water." },
        remove: { title: "Want to skip today?", body: "Rest is fine too. Your streak’s safe." },
      },
      professional: {
        failed: { title: "Set not recorded", body: "The connection was lost during your last set. Your earlier sets were saved. Please enter the set again.", main: "Enter set", other: "Skip" },
        rows: ["Workout completed", "Heart rate improved", "Class booked", "Seven-day streak"],
        reminder: { title: "Your class starts in one hour", body: "Please arrive ten minutes early." },
        remove: { title: "Skip this workout?", body: "Your streak will not be affected." },
      },
      direct: {
        failed: { title: "Set not saved", body: "You went offline. Add it again.", main: "Add set", other: "Skip" },
        rows: ["Done", "Heart rate down", "Booked", "7 days"],
        reminder: { title: "Legs. 1 hour.", body: "Bring water." },
        remove: { title: "Skip today?", body: "Streak stays." },
      },
      detailed: {
        failed: { title: "Your last set was not saved", body: "Your phone lost its connection during set four, so it was not recorded. Sets one to three are safe. Add your reps now and today’s total will be right.", main: "Add set four again", other: "Skip" },
        rows: ["Monday took 42 minutes", "Pulse down 4 beats", "Your 6 PM spot is booked", "Seven days in a row"],
        reminder: { title: "Leg day starts at 6 PM", body: "It is a 45 minute class with Ada in Studio 2. Doors open at 5:50." },
        remove: { title: "Skip today’s leg day?", body: "Your spot goes to someone waiting. Your streak stays at seven." },
      },
    },
  },
};
