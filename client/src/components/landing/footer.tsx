import { navLinks } from "./content";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold">PTW</p>
          <p className="mt-1 text-sm text-muted">ระบบจัดการใบอนุญาตทำงาน</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 text-sm text-muted">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-block py-2 transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
