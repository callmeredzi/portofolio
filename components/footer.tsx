import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-white/10 bg-white/80 dark:bg-black/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="text-lg font-bold text-gray-900 dark:text-white hover:text-red-500 transition-colors">
                Portofolio
              </Link>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                Developer & Economist exploring the intersection of technology,
                markets, and human behavior.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Navigation</h3>
              <ul className="mt-3 space-y-2">
                <FooterLink href="/">Home</FooterLink>
                <FooterLink href="/portfolio">Portfolio</FooterLink>
                <FooterLink href="/products">Products</FooterLink>
                <FooterLink href="/library">Library</FooterLink>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Connect</h3>
              <ul className="mt-3 space-y-2">
                <FooterLink href="/roadmap">Roadmap</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="https://github.com/redzi">GitHub</FooterLink>
                <FooterLink href="https://linkedin.com/in/redzi">LinkedIn</FooterLink>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 dark:border-white/10 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {currentYear} Hedwig Adityas. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isExternal = href.startsWith("http");

  return (
    <li>
      <Link
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-sm text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}
