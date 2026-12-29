import { useState } from "react";
import { ArrowUpRight, Leaf, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "dashboard", label: "Insights", href: "#dashboard" },
  { id: "features", label: "Features", href: "#features" },
  { id: "contact", label: "Contact", href: "#contact" },
];

function Navbar({ activeSection = "home", onGetStarted }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleCtaClick = (e) => {
    setMenuOpen(false);
    if (onGetStarted) {
      e.preventDefault();
      onGetStarted();
    }
  };

  return (
    <header className="sticky top-4 z-50 w-[92%] max-w-[1350px] mx-auto">
      <nav
        aria-label="Primary navigation"
        className="brutal-card px-4 sm:px-6 md:px-7 py-3 rounded-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 rounded-lg"
          >
            <span
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#E8B4C8] border-2 border-[#241B22] shadow-[2px_2px_0_#241B22] text-[#7A2E5D]"
              aria-hidden="true"
            >
              <Leaf className="w-5 h-5 stroke-[2.5]" />
            </span>

            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-[#241B22]">
              Carbon{" "}
              <span className="text-[#7A2E5D] underline decoration-[#E8B4C8] decoration-4 underline-offset-4">
                Lens
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 text-sm font-bold">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-4 py-2 rounded-xl bg-[#E8B4C8] text-[#241B22] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] transition"
                      : "px-4 py-2 rounded-xl text-[#241B22] border-2 border-transparent hover:border-[#241B22] hover:bg-[#FAF7F9] transition"
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <a
              href="#analyze"
              onClick={handleCtaClick}
              className="hidden sm:inline-flex items-center gap-1.5 brutal-button px-5 py-2.5 rounded-xl text-sm whitespace-nowrap"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E8B4C8] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] text-[#241B22] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition"
            >
              {menuOpen ? (
                <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden mt-4 pt-4 border-t-2 border-[#241B22] flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-4 py-2.5 rounded-xl bg-[#E8B4C8] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] text-[#241B22] font-extrabold text-sm"
                      : "px-4 py-2.5 rounded-xl text-[#241B22] border-2 border-transparent hover:border-[#241B22] hover:bg-[#FAF7F9] font-bold text-sm transition"
                  }
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#analyze"
              onClick={handleCtaClick}
              className="sm:hidden mt-2 inline-flex items-center justify-center gap-1.5 brutal-button px-5 py-3 rounded-xl text-sm"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
