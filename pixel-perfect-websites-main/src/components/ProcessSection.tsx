import { Monitor, Code, Rocket, Headphones } from "lucide-react";

const steps = [
  {
    icon: Monitor,
    step: "01",
    title: "Discovery & Planning",
    description: "We understand your business goals, target audience, and brand identity to create a strategic roadmap.",
  },
  {
    icon: Code,
    step: "02",
    title: "Design & Development",
    description: "Our designers craft pixel-perfect mockups while developers build responsive, fast-loading websites.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Testing & Launch",
    description: "Rigorous testing across devices and browsers ensures a flawless launch day experience.",
  },
  {
    icon: Headphones,
    step: "04",
    title: "Support & Growth",
    description: "Ongoing maintenance, SEO optimization, and feature updates to keep your site performing at its best.",
  },
];

const ProcessSection = () => {
  return (
    <section className="bg-cream-dark py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold italic text-foreground">
            How We Work
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-2">
            A seamless process from concept to launch
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="font-display text-xs font-bold text-secondary">{item.step}</span>
              <h3 className="font-accent text-base font-bold text-foreground mt-1">{item.title}</h3>
              <p className="font-body text-xs text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
