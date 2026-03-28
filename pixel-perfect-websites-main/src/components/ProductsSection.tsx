import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const products = [
  { image: product1, title: "Landing Pages", subtitle: "High-converting designs", price: "From ₹9,999" },
  { image: product2, title: "Business Websites", subtitle: "Professional online presence", price: "From ₹24,999" },
  { image: product3, title: "Web Applications", subtitle: "Custom-built solutions", price: "From ₹49,999" },
  { image: product4, title: "Maintenance Plans", subtitle: "Ongoing support & updates", price: "From ₹4,999/mo" },
];

const ProductsSection = () => {
  return (
    <section className="bg-cream py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold italic text-foreground">
            Our Packages
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-2">
            Affordable solutions for every business size
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={512}
                  height={512}
                />
              </div>
              <h3 className="font-accent text-sm font-bold text-foreground">{product.title}</h3>
              <p className="font-body text-xs text-muted-foreground">{product.subtitle}</p>
              <p className="font-body text-sm font-semibold text-secondary mt-1">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
