const stats = [
  { number: "500+", label: "Websites Delivered" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "50+", label: "Industries Served" },
  { number: "24/7", label: "Support Available" },
];

const StatsSection = () => {
  return (
    <section className="bg-primary py-14 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, idx) => (
          <div key={idx}>
            <p className="font-display text-3xl md:text-4xl font-bold text-secondary">{stat.number}</p>
            <p className="font-body text-sm text-primary-foreground/80 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
