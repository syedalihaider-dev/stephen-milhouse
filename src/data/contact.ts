/**
 * Contact page copy. All site-written; listed for approval in
 * docs/CONTENT-APPROVAL.md §13. No address, phone number, office or hours
 * is given because none has been confirmed.
 */

export const contactPage = {
  metaTitle: "Contact",
  metaDescription:
    "Write to Stephen W. Milhouse, author of I Know Where GOD Lives: reader feedback, media and interview requests, speaking engagements, and publishing inquiries.",
  hero: {
    label: "Contact",
    title: ["Write to", "Stephen"],
    lede: "Questions about the books, thoughts from a reader, requests for interviews or talks, publishing and business inquiries: send them here and they will be passed to Stephen by email.",
    seal: "I Know Where GOD Lives · Stephen W. Milhouse · ",
  },
  how: [
    { title: "Choose a subject", text: "Tell us what your message is about, so it reaches the right reply sooner." },
    { title: "Write your letter", text: "Say as much or as little as you like, in your own words." },
    { title: "Hear back by email", text: "Any reply comes to the email address you give. Your message is not published." },
  ],
  aside: {
    title: "A few notes before you write",
    notes: [
      { title: "Media & interviews", text: "Please include the outlet, the format (print, podcast, video) and any deadline. Background on the books is on the Media page.", link: { label: "Media & Interviews", href: "/media" } },
      { title: "Speaking", text: "Please include the event, the date, the place and the audience you expect." },
      { title: "Readers", text: "If your message is about a particular passage, say which volume and which verse of Genesis it concerns." },
    ],
  },
  form: {
    label: "The letter",
    salutation: "Dear Stephen,",
    signOff: "From",
    requiredNote: "All fields are required unless marked optional.",
    fields: {
      inquiryType: "What is your message about?",
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Your message",
      organization: "Website or organization",
      optional: "optional",
    },
    hints: {
      email: "Used only to reply to you.",
      organization: "For media, speaking and business inquiries.",
    },
    submit: "Send your letter",
    sending: "Sending…",
    errorSummary: "Please check the following before sending:",
  },
  privacy: {
    title: "Your privacy",
    text: "What you send here is used only to read and reply to your message. It is passed to our email delivery service and sent to Stephen as an email; this website does not keep a copy. To prevent abuse, a scrambled form of your network address is held in memory for a few minutes and then discarded.",
    policyPending: "A full privacy policy will be published on this site.",
  },
  success: {
    label: "Sent",
    title: "Thank you. Your letter is on its way.",
    text: "Your message has been accepted for delivery to Stephen. A reply, if one is needed, will come to",
    again: "Write another message",
  },
  notConfigured:
    "The contact form is being set up and cannot send messages yet. Anything you write here will not be sent until it is ready.",
  closing: {
    label: "While you wait",
    title: "Begin where the books begin.",
    text: "Ten volumes, one continuous manuscript, starting with the first nine chapters of Genesis.",
    primary: { label: "Explore the Series", href: "/the-series" },
    secondary: { label: "Volume 1", href: "/the-series/volume-1" },
  },
};
