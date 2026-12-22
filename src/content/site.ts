/**
 * Details shared by both languages.
 * TODO before launch: replace the email, add the links, then set isDraft to false.
 */
export const site = {
  /** Shows the draft notice and asks search engines not to index the site. */
  isDraft: true,
  email: "hello@example.com",
  /** Put the file in /public and set e.g. "/cv.pdf". Hidden while null. */
  cvUrl: null as string | null,
  /** e.g. { label: "Behance", url: "https://…" }. Hidden while empty. */
  social: [] as { label: string; url: string }[],
};
