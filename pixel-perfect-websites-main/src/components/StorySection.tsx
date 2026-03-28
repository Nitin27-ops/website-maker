import storyImage from "@/assets/story-illustration.jpg";
import { Heart, MessageCircle, Share2 } from "lucide-react";

const StorySection = () => {
  return (
    <section className="bg-cream py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl md:text-5xl font-bold italic text-foreground leading-tight">
            Built with<br />
            <span className="text-secondary">Partnership</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-4 leading-relaxed">
            Every website we build is a collaboration between our skilled
            developers and your unique vision. We don't just create websites —
            we craft digital experiences that grow your business and connect
            you with your audience.
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="rounded-lg overflow-hidden w-full max-w-sm">
            <img
              src={storyImage}
              alt="Our team collaborating with clients"
              className="w-full h-auto object-cover"
              loading="lazy"
              width={640}
              height={640}
            />
          </div>
          <p className="font-body text-xs text-muted-foreground mt-4 text-center max-w-sm">
            We believe in transparent communication and dedicated support
            throughout every project. From initial concept to final launch,
            our team works closely with you to ensure your website
            exceeds expectations.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <span className="font-body text-xs text-muted-foreground">Trusted by 500+ clients</span>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-secondary-foreground">
                <Heart className="w-3.5 h-3.5" />
              </button>
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground">
                <MessageCircle className="w-3.5 h-3.5" />
              </button>
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground">
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
