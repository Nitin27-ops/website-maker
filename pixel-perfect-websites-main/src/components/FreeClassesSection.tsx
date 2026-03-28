import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";

const classes = [
  {
    image: service1,
    title: "Custom Web Design",
    description: "Bespoke designs tailored to your brand identity and vision.",
  },
  {
    image: service2,
    title: "Website Development",
    description: "Robust development with modern tools and frameworks.",
  },
  {
    image: service3,
    title: "E-Commerce Solutions",
    description: "Transform your business with powerful online storefronts.",
  },
];

const FreeClassesSection = () => {
  return (
    <section className="bg-navy py-16 px-6 md:px-16">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-foreground italic">
          Our Services
        </h2>
        <p className="font-body text-sm text-navy-foreground/70 mt-2">
          Everything you need to launch and grow online
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {classes.map((item, idx) => (
          <div key={idx} className="rounded-lg overflow-hidden">
            <div className="h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
                width={640}
                height={512}
              />
            </div>
            <div className="bg-navy pt-4 pb-2">
              <h3 className="font-accent text-lg font-bold text-navy-foreground">
                {item.title}
              </h3>
              <p className="font-body text-sm text-navy-foreground/60 mt-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FreeClassesSection;
