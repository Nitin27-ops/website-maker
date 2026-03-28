import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹9,999",
    period: "one-time",
    description: "Perfect for small businesses & startups",
    features: [
      "Single page responsive website",
      "Mobile-friendly design",
      "Contact form integration",
      "Basic SEO setup",
      "1 round of revisions",
      "Delivery in 5 days",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₹24,999",
    period: "one-time",
    description: "Ideal for growing businesses",
    features: [
      "Up to 7 pages",
      "Custom UI/UX design",
      "CMS integration",
      "Advanced SEO optimization",
      "Social media integration",
      "3 rounds of revisions",
      "Delivery in 10 days",
      "30 days free support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "₹49,999+",
    period: "custom",
    description: "For large-scale web applications",
    features: [
      "Unlimited pages",
      "Custom web application",
      "E-commerce functionality",
      "Payment gateway integration",
      "Admin dashboard",
      "API integrations",
      "Unlimited revisions",
      "90 days free support",
    ],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section className="bg-cream-dark py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold italic text-foreground">
            Pricing Plans
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-2">
            Transparent pricing with no hidden charges
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-6 flex flex-col ${
                plan.highlighted
                  ? "bg-primary text-primary-foreground ring-2 ring-secondary scale-[1.03]"
                  : "bg-background border border-border"
              }`}
            >
              {plan.highlighted && (
                <span className="font-body text-xs font-semibold bg-secondary text-secondary-foreground px-3 py-1 rounded-full w-fit mb-3">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <p className={`font-body text-xs mt-1 ${plan.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <div className="mt-4 mb-6">
                <span className="font-display text-3xl font-bold">{plan.price}</span>
                <span className={`font-body text-xs ml-1 ${plan.highlighted ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                  / {plan.period}
                </span>
              </div>
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-secondary" : "text-primary"}`} />
                    <span className={`font-body text-sm ${plan.highlighted ? "text-primary-foreground/90" : "text-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-6 font-body text-sm font-semibold py-3 rounded-full transition-opacity hover:opacity-90 ${
                  plan.highlighted
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
