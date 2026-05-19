import { useState } from "react";
import { SERVICE_LINKS, SITE } from "@/lib/site";
import { Phone } from "lucide-react";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Placeholder — no backend wired. In production, post to /api or email service.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-card border border-border rounded-sm p-8 text-center shadow-elegant">
        <div className="font-display text-2xl text-forest-deep mb-2">Thank you!</div>
        <p className="text-muted-foreground mb-5">
          We received your request and will be in touch shortly. For urgent or emergency tree
          service, please call us directly.
        </p>
        <a href={SITE.phoneHref} className="inline-flex items-center gap-2 bg-forest-deep text-cream px-5 py-3 rounded-sm font-semibold">
          <Phone className="size-4" /> {SITE.phone}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`bg-card border border-border rounded-sm p-6 sm:p-8 shadow-elegant ${compact ? "" : ""}`}
    >
      <div className="mb-6">
        <div className="text-gold uppercase text-xs tracking-widest mb-2">Free Estimate</div>
        <h3 className="font-display text-2xl text-forest-deep">Request a Quote</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Tell us about your property and we'll respond fast with honest pricing.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-forest-deep mb-1.5">
            Service Needed
          </label>
          <select
            name="service"
            className="w-full bg-background border border-input rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            defaultValue=""
          >
            <option value="" disabled>Select a service…</option>
            {SERVICE_LINKS.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Other">Other / Multiple</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-forest-deep mb-1.5">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us about the property, access, and what you need done."
            className="w-full bg-background border border-input rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-gold text-forest-ink hover:bg-gold-soft py-4 rounded-sm font-semibold uppercase tracking-wider text-sm shadow-gold transition-colors"
      >
        Send Request
      </button>
      <p className="text-xs text-muted-foreground mt-3 text-center">
        Or call us directly at{" "}
        <a href={SITE.phoneHref} className="text-forest-deep font-semibold underline">
          {SITE.phone}
        </a>
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-forest-deep mb-1.5">
        {label}{required && <span className="text-gold ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-background border border-input rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
      />
    </div>
  );
}
