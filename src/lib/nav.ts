export const mainNav = [
  { href: "/start-here", label: "Start Here" },
  { href: "/topics", label: "Topics" },
  { href: "/what-is-postpartum-occupational-therapy", label: "What Is Postpartum OT?" },
  { href: "/podcast", label: "Podcast" },
  { href: "/community", label: "Community" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
] as const;

/** The 6 topic pages, shared by the header Topics menu, the mobile menu and the footer. */
export const topicNav = [
  { href: "/topics/postpartum-sleep", label: "Postpartum sleep deprivation" },
  { href: "/topics/feeding-routines", label: "Feeding routines and pumping" },
  { href: "/topics/newborn-daily-routine", label: "Newborn daily routine" },
  { href: "/topics/postpartum-recovery", label: "Postpartum recovery" },
  { href: "/topics/postpartum-mental-load-identity", label: "Postpartum mental load and identity" },
  { href: "/topics/dads-and-partners", label: "Help for dads and partners" },
] as const;

export const helpHref = "/need-help-now";

export const footerNav = [
  { href: "/services", label: "For Professionals" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/accessibility-disclaimer", label: "Accessibility" },
  { href: "/anti-discriminatory-policy", label: "Anti-Discriminatory Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-and-conditions", label: "Terms" },
] as const;
