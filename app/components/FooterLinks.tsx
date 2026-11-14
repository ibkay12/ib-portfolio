const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ibukunsobayo/" },
  { label: "Email", href: "mailto:ibukuns77@gmail.com" },
  { label: "Resume", href: "https://drive.google.com/file/d/1RjJ6y5UZfwLII0Cp1v-ck_ss4FvsjAVM/view?usp=sharing" },
];

export function FooterLinks() {
  return (
    <ul style={{ display: "flex", gap: "1.5rem", listStyle: "none" }}>
      {LINKS.map(({ label, href }) => (
        <li key={label}>
          <a href={href} style={{ color: "var(--muted)", textDecoration: "underline", textUnderlineOffset: 3 }}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
