/*
  Help lines. 988, the National Maternal Mental Health Hotline and 911 were
  verified Nov 19, 2026 (family-first plan). PSI's HelpLine was verified on
  postpartum.net on Dec 4, 2026: it returns calls and texts 8 AM to 11 PM
  Eastern and says it is not a crisis line. Test every number before launch.
*/
export type HelpLine = {
  name: string;
  detail: string;
  href: string;
  action: string;
};

/** The three lines shown wherever a help box appears. */
export const helpLines: HelpLine[] = [
  {
    name: "988 Suicide and Crisis Lifeline",
    detail: "Call or text 988, any time.",
    href: "tel:988",
    action: "Call 988",
  },
  {
    name: "National Maternal Mental Health Hotline",
    detail: "Call or text 1-833-TLC-MAMA (1-833-852-6262), 24/7. A support line, not a crisis line.",
    href: "tel:18338526262",
    action: "Call the hotline",
  },
  {
    name: "Emergency",
    detail: "If you or your baby are in danger, call 911.",
    href: "tel:911",
    action: "Call 911",
  },
];

export const psiHelpLine = {
  name: "Postpartum Support International HelpLine",
  call: "1-800-944-4773",
  callHref: "tel:18009444773",
  text: 'Text "Help" to 800-944-4773, or text en Español to 971-203-7773.',
  hours: "Leave a confidential message any time. A trained volunteer returns calls and texts every day, 8 AM to 11 PM Eastern.",
  note: "Not a crisis line.",
};
