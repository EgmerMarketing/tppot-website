/** Decorative botanical sprig. Teal stroke only; never used as text. */
export default function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="26"
      height="20"
      viewBox="0 0 26 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 17C8 15 14 10 21 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M12 11C11.5 7.5 14 4.5 17.5 4C17 7.5 15 10.5 12 11Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M8.5 14.5C5.5 14 3.5 11.5 4 8.5C7 9 9 11.5 8.5 14.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
