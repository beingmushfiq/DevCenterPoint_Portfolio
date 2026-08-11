"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--cf-bg)",
        borderTop: "1px solid var(--cf-border)",
      }}
      aria-label="Site footer"
    >
      <div className="container-site" style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">

          {/* Wordmark + tagline */}
          <div className="lg:col-span-5">
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: "var(--cf-text-dim)",
                marginBottom: "0.75rem",
              }}
            >
              DEV CENTER POINT
            </div>
            <p
              className="text-label"
              style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", maxWidth: "22rem" }}
            >
              Digital products, software systems, and intelligent applications
              built for real-world complexity.
            </p>
          </div>

          {/* Nav links */}
          <nav className="lg:col-span-4" aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2" role="list">
              {[
                { label: "Work",         href: "#work" },
                { label: "Capabilities", href: "#capabilities" },
                { label: "About",        href: "#about" },
                { label: "Contact",      href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-label"
                    style={{
                      fontSize: "0.5625rem",
                      color: "var(--cf-text-muted)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "var(--cf-text-dim)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "var(--cf-text-muted)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <div className="lg:col-span-3 lg:text-right">
            <p className="text-label" style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)" }}>
              © {year} DevCenterPoint
            </p>
            <p className="text-label" style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", marginTop: "0.25rem", opacity: 0.5 }}>
              Dhaka, Bangladesh · All rights reserved
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
