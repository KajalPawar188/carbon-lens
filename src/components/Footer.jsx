import { Leaf } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer
      id="contact"
      className="border-t-[3px] border-[#241B22] bg-[#FFFFFF] mt-16 scroll-mt-24"
    >
      <div className="max-w-[1350px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 rounded-lg"
            >
              <span
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#E8B4C8] border-2 border-[#241B22] shadow-[2px_2px_0_#241B22] text-[#7A2E5D]"
                aria-hidden="true"
              >
                <Leaf className="w-5 h-5 stroke-[2.5]" />
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-[#241B22]">
                Carbon <span className="plum-text">Lens</span>
              </span>
            </a>

            <p className="text-[#5B4856] mt-4 max-w-sm leading-7 text-sm font-medium">
              Making the digital world greener, one website at a time.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[#241B22] font-extrabold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm font-bold text-[#5B4856]">
              <a
                href="#home"
                className="hover:text-[#7A2E5D] hover:underline decoration-[#E8B4C8] decoration-2 underline-offset-4 transition w-fit"
              >
                Home
              </a>
              <a
                href="#dashboard"
                className="hover:text-[#7A2E5D] hover:underline decoration-[#E8B4C8] decoration-2 underline-offset-4 transition w-fit"
              >
                Insights
              </a>
              <a
                href="#features"
                className="hover:text-[#7A2E5D] hover:underline decoration-[#E8B4C8] decoration-2 underline-offset-4 transition w-fit"
              >
                Features
              </a>
              <a
                href="#analyze"
                className="hover:text-[#7A2E5D] hover:underline decoration-[#E8B4C8] decoration-2 underline-offset-4 transition w-fit"
              >
                Analyze URL
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-[#241B22] font-extrabold mb-4 text-sm uppercase tracking-wider">
              Follow Us
            </h3>

            <div className="flex gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Carbon Lens on ${item.name}`}
                  className="w-11 h-11 rounded-xl bg-[#FAF7F9] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] flex items-center justify-center text-[#241B22] hover:bg-[#E8B4C8] hover:text-[#7A2E5D] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#241B22] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t-2 border-[#241B22]/15 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-[#5B4856] font-semibold text-sm">
          <span>© 2026 Carbon Lens. All Rights Reserved.</span>
          <Leaf className="w-4 h-4 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
