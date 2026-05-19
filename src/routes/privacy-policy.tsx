import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-about.jpg";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | 3 Angels Lawn & Tree Care" },
      { name: "description", content: "Privacy policy for 3 Angels Lawn & Tree Care." },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHero image={heroImg} title="Privacy Policy" eyebrow="Legal" showPhone={false} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-stone space-y-5 text-muted-foreground leading-relaxed">
          <p>3 Angels Lawn & Tree Care ("we", "us") respects your privacy. This policy explains what information we collect and how we use it.</p>
          <h2 className="font-display text-2xl text-forest-deep">Information we collect</h2>
          <p>When you request an estimate or contact us, we collect your name, phone number, email address, and details about the property and service you need. We use this information only to respond to your request and provide service.</p>
          <h2 className="font-display text-2xl text-forest-deep">How we use it</h2>
          <p>We use your information to contact you, schedule estimates, and provide tree and land clearing services. We do not sell or rent your information to third parties.</p>
          <h2 className="font-display text-2xl text-forest-deep">Cookies and analytics</h2>
          <p>Our site may use basic cookies and analytics to understand site traffic and improve user experience.</p>
          <h2 className="font-display text-2xl text-forest-deep">Contact</h2>
          <p>Questions about this policy? Call us at 863-273-5509.</p>
        </div>
      </section>
    </>
  );
}
