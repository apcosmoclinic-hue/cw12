import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SITE_CONFIG } from "@/data/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.name} in Latur.`,
  path: "/privacy-policy",
});

const headingClass =
  "mb-3 font-display text-xl font-semibold text-[var(--color-ink)]";

const linkClass =
  "font-medium text-[var(--color-ink)] underline underline-offset-4";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />

      <section className="py-24 sm:py-28">
        <div className="prose-content mx-auto max-w-3xl space-y-8 px-6 leading-relaxed text-[var(--color-muted)]">
          <p className="text-sm">
            Last updated: <time dateTime="2026-07">July 2026</time>
          </p>

          <div>
            <h2 className={headingClass}>1. Introduction</h2>
            <p>
              {SITE_CONFIG.name} (&ldquo;the Clinic&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) is committed to protecting the privacy of
              visitors to our website and patients who use our services. This
              policy explains what information we collect, how we use it, and
              the choices you have.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>2. Information We Collect</h2>
            <p>
              When you use our appointment form or contact us, we may collect
              your name, phone number, email address, and details about your
              medical concern. Any health information we receive through the
              website is limited to what you voluntarily share to help us
              prepare for your visit.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>3. How We Use Your Information</h2>
            <p>
              We use information submitted through our website solely to respond
              to appointment requests, confirm bookings, and communicate with
              you about your visit. We do not sell or rent your personal
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>4. Medical Records</h2>
            <p>
              We maintain medical records created during your treatment at the
              clinic in accordance with applicable Indian medical record-keeping
              regulations. We keep these records confidential and restrict access
              to authorised clinical staff.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>5. Cookies &amp; Analytics</h2>
            <p>
              Our website may use basic analytics tools to understand how
              visitors use the site and to improve its content and navigation.
              This data is aggregated and does not personally identify you.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>6. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of the
              personal information we hold about you. You can contact the clinic
              using the details below.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>7. Contact Us</h2>
            <p>
              For questions about this policy, call the clinic at{" "}
              <a
                href={`tel:${SITE_CONFIG.contact.phonePrimaryRaw}`}
                className={linkClass}
              >
                {SITE_CONFIG.contact.phonePrimary}
              </a>{" "}
              or use the options on our{" "}
              <Link href="/contact" className={linkClass}>
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}