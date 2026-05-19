import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-about.jpg";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service | 3 Angels Lawn & Tree Care" },
      { name: "description", content: "Terms of service for 3 Angels Lawn & Tree Care." },
    ],
    links: [{ rel: "canonical", href: "/terms-of-service" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero image={heroImg} title="Terms of Service" eyebrow="Legal" showPhone={false} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-5 text-muted-foreground leading-relaxed">
          <p>By using this site and engaging 3 Angels Lawn & Tree Care for services, you agree to the following terms.</p>
          <h2 className="font-display text-2xl text-forest-deep">Estimates</h2>
          <p>Written estimates are valid for 30 days unless otherwise noted. Actual job conditions discovered after the start of work may require adjustments, which we will discuss with you before proceeding.</p>
          <h2 className="font-display text-2xl text-forest-deep">Scope of work</h2>
          <p>We perform the services described in your written estimate. Additional services will require a new estimate or change order.</p>
          <h2 className="font-display text-2xl text-forest-deep">Liability</h2>
          <p>We carry liability and workers' compensation insurance. A certificate of insurance is available on request.</p>
          <h2 className="font-display text-2xl text-forest-deep">Payment</h2>
          <p>Payment terms are stated on each estimate. Past due balances may be subject to interest or collection costs.</p>
          <h2 className="font-display text-2xl text-forest-deep">Contact</h2>
          <p>Questions? Call 863-273-5509.</p>
        </div>
      </section>
    </>
  );
}
