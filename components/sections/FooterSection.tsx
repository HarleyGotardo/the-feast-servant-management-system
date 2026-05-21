import Link from "next/link";
import { Globe, Link as LinkIcon, Share2 } from "lucide-react";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#ministries", label: "Ministries" },
  { href: "#events", label: "Events" },
  { href: "#serve", label: "Serve" },
  { href: "#contact", label: "Contact" },
];

export function FooterSection() {
  return (
    <footer className="border-t border-zinc-200 bg-white px-6 py-14 sm:px-10 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 rounded-3xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-800">
            The Feast
          </div>
          <p className="max-w-xl text-sm leading-7 text-zinc-700">A spiritually warm community where people gather to worship, grow, and serve together in Jesus’ light.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[auto_auto] lg:items-center">
          <div className="grid gap-3 text-sm text-zinc-700">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-zinc-950">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 text-zinc-700">
            <Link href="#" aria-label="Website" className="transition hover:text-amber-500"><Globe className="h-5 w-5" /></Link>
            <Link href="#" aria-label="Social" className="transition hover:text-amber-500"><LinkIcon className="h-5 w-5" /></Link>
            <Link href="#" aria-label="Share" className="transition hover:text-amber-500"><Share2 className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-zinc-200 pt-6 text-sm text-zinc-600">
        © 2026 The Feast by the Light of Jesus Family. Bringing hope, healing, and community to every gathering.
      </div>
    </footer>
  );
}
