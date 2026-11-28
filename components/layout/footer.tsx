import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";
import { FOOTER_TREATMENT_LINKS } from "@/data/faqs";
import { SITE_CONFIG } from "@/data/site-config";

const quickLinks = [
  { href: "/about-clinic", label: "About the Clinic" },
  { href: "/doctor", label: "About Dr. Anand Patil" },
  { href: "/treatments", label: "All Treatments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: SITE_CONFIG.social.facebook, label: "Facebook", icon: FacebookIcon },
  { href: SITE_CONFIG.social.instagram, label: "Instagram", icon: InstagramIcon },
  { href: SITE_CONFIG.social.youtube, label: "YouTube", icon: YoutubeIcon },
];

const headingClass =
  "mb-5 font-display text-sm font-semibold uppercase tracking-wider text-white/60";

const linkClass =
  "rounded-sm text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300";

const contactIconClass =
  "mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]";

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="min-w-0">
            <Link
              href="/"
              className={`mb-5 inline-flex items-center gap-4 ${linkClass}`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-md">
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold leading-tight tracking-tight text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-white/70">
              {SITE_CONFIG.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className={`grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-[var(--color-primary)] ${linkClass}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className={headingClass}>Quick Links</h2>
            <ul className="space-y-3 text-sm">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer treatment links">
            <h2 className={headingClass}>Popular Treatments</h2>
            <ul className="space-y-3 text-sm">
              {FOOTER_TREATMENT_LINKS.map(({ slug, shortName }) => (
                <li key={slug}>
                  <Link href={`/treatments/${slug}`} className={linkClass}>
                    {shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <h2 className={headingClass}>Get in Touch</h2>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className={contactIconClass} />
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.address.full}
                </address>
              </li>

              <li className="flex items-start gap-3">
                <Phone aria-hidden="true" className={contactIconClass} />
                <div className="flex flex-col items-start gap-1">
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimaryRaw}`}
                    className={linkClass}
                  >
                    {SITE_CONFIG.contact.phonePrimary}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneLandlineRaw}`}
                    className={linkClass}
                  >
                    {SITE_CONFIG.contact.phoneLandline}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock aria-hidden="true" className={contactIconClass} />
                <div className="min-w-0 flex-1">
                  <p className="mb-2 font-medium text-white">Clinic hours</p>
                  <dl className="space-y-1.5">
                    {SITE_CONFIG.hours.map(({ day, time }) => (
                      <div
                        key={day}
                        className="flex flex-wrap justify-between gap-x-3 gap-y-0.5"
                      >
                        <dt>{day}</dt>
                        <dd>{time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 text-center text-xs text-white/65 lg:flex-row lg:justify-between lg:text-left">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://www.codewinxitsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-semibold text-teal-300 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
            >
              CodeWinx IT Solutions
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>

          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}