import Link from "next/link";
import { navLinks } from "./content";
import { MobileMenu } from "./mobile-menu";
import { btnNav } from "./styles";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
            P
          </span>
          <span className="text-base font-semibold tracking-tight">PTW</span>
        </Link>

        <ul className="hidden items-center gap-5 lg:gap-8 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden h-9 items-center px-3 text-sm text-muted transition-colors duration-200 hover:text-foreground sm:inline-flex"
          >
            เข้าสู่ระบบ
          </Link>
          <a href="#contact" className={btnNav}>ขอเดโม</a>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
