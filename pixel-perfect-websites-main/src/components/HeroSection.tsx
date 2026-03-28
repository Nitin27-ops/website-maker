import heroImage from "@/assets/hero-illustration.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
        <img
          src={heroImage}
          alt="Craft stunning websites with our team"
          className="w-full h-full object-cover"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 flex flex-col justify-end pb-16 pl-8 md:pl-16">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight max-w-xl drop-shadow-lg">
            <span className="italic">Crafted</span><br />
            <span className="text-3xl md:text-4xl lg:text-5xl">with our</span>{" "}
            <span className="text-5xl md:text-7xl lg:text-8xl">Experts</span>
          </h1>
          <button className="mt-6 bg-primary text-primary-foreground font-body text-sm font-semibold px-6 py-3 rounded-full w-fit hover:opacity-90 transition-opacity">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
