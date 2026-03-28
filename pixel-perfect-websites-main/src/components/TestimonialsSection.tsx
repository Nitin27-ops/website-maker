import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Founder, BloomBox",
    text: "Artisan built our e-commerce site in just 3 weeks. Sales increased by 40% in the first month. Absolutely brilliant team!",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "CEO, TechNova Solutions",
    text: "Professional, creative, and incredibly responsive. Our new website perfectly represents our brand and has boosted our lead generation significantly.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Director, GreenLeaf Organics",
    text: "From design to deployment, the entire experience was seamless. They understood our vision from day one and delivered beyond expectations.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-navy py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold italic text-navy-foreground">
            What Our Clients Say
          </h2>
          <p className="font-body text-sm text-navy-foreground/70 mt-2">
            Real stories from businesses we've helped grow
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-navy-foreground/5 rounded-lg p-6 border border-navy-foreground/10">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="font-body text-sm text-navy-foreground/80 leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="mt-4 pt-4 border-t border-navy-foreground/10">
                <p className="font-accent text-sm font-bold text-navy-foreground">{t.name}</p>
                <p className="font-body text-xs text-navy-foreground/60">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
