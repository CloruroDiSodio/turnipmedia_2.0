import type { ReactNode } from "react";
import Link from "next/link";
import HeaderMenu from "../../components/molecules/HeaderMenu/HeaderMenu";
import ParticlesBg from "../../components/atoms/ParticlesBg/Particles";
import BackgroundToggle from "../../components/atoms/BackgroundToggle/BackgroundToggle";

// Replaces the pathname check previously living in App.js:
// header + particles are rendered only for "/", "/resume" and "/contacts".
export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* First focusable element: lets keyboard users bypass the nav. */}
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ParticlesBg />
      {/* Pinned to the bottom-right corner, but early in the tab order (right
          after the skip link) so the motion can be paused before anything
          else (WCAG 2.2.2). */}
      <div className="background-dock">
        <BackgroundToggle />
      </div>
      <HeaderMenu />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <ul className="site-footer__links">
          <li><Link href="/privacy/">Privacy</Link></li>
          <li><Link href="/accessibility/">Accessibility</Link></li>
        </ul>
      </footer>
    </>
  );
}
