const CTASection = () => {
  return (
    <section className="bg-secondary py-16 px-6 md:px-16 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground">
          Ready to Build Your Dream Website?
        </h2>
        <p className="font-body text-sm text-secondary-foreground/80 mt-4 leading-relaxed">
          Let's discuss your project today. Get a free consultation and a custom
          quote tailored to your business needs. No commitments, just great ideas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button className="bg-primary text-primary-foreground font-body text-sm font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity">
            Book Free Consultation
          </button>
          <button className="bg-secondary-foreground/10 text-secondary-foreground font-body text-sm font-semibold px-8 py-3 rounded-full border border-secondary-foreground/20 hover:opacity-90 transition-opacity">
            View Portfolio
          </button>
        </div>
        <p className="font-body text-xs text-secondary-foreground/60 mt-4">
          📞 +91 98765 43210 &nbsp;|&nbsp; ✉ hello@artisanweb.in
        </p>
      </div>
    </section>
  );
};

export default CTASection;
