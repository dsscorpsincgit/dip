import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Utensils, Gamepad2, Target } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AppDownloadModal } from "@/components/ui/AppDownloadModal";

import heroImage from "@/assets/hero-lounge.jpg";
import foodImage from "@/assets/food-experience.jpg";
import gamingImage from "@/assets/gaming-ps5.jpg";
import snookerImage from "@/assets/snooker-table.jpg";

const experiences = [
  {
    id: "food",
    title: "Food & Beverages",
    subtitle: "Culinary Excellence",
    description: "Artisanal cuisine meets premium cocktails. Every dish crafted to perfection.",
    image: foodImage,
    icon: Utensils,
    link: "/food",
    accent: "primary",
  },
  {
    id: "gaming",
    title: "PS5 Gaming",
    subtitle: "Next-Gen Experience",
    description: "Cutting-edge gaming stations. Immersive worlds await.",
    image: gamingImage,
    icon: Gamepad2,
    link: "/games",
    accent: "primary",
  },
  {
    id: "snooker",
    title: "Snooker Lounge",
    subtitle: "Timeless Elegance",
    description: "Professional tables in a refined atmosphere. Where precision meets luxury.",
    image: snookerImage,
    icon: Target,
    link: "/games",
    accent: "snooker",
  },
];

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroImage}
              alt="LuxeLounge Premium Experience"
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 pt-24 flex justify-center">
  <div className="max-w-3xl text-center">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs tracking-widest font-medium mb-6 mx-auto">

                Premium Experience
              </span>
            </motion.div>

            <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.5 }}
  className="font-display text-center text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-5xl mx-auto"
>
  One Lounge,{" "}
  <span className="text-gradient-primary block md:inline">
    Three Experiences
  </span>
</motion.h1>

<motion.p
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.7 }}
  className="text-center text-base md:text-xl text-foreground-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
>
  Order food, book gaming sessions, or reserve snooker tables — all seamlessly
  through our mobile app.
</motion.p>


            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <PremiumButton
                variant="primary"
                size="lg"
                onClick={() => setIsModalOpen(true)}
              >
                Get the App
                <ArrowRight size={18} />
              </PremiumButton>
              <Link to="/experience">
                <PremiumButton variant="secondary" size="lg">
                  Explore Experience
                </PremiumButton>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-foreground-muted/30 flex justify-center pt-2"
          >
            <div className="w-1.5 h-2.5 rounded-full bg-foreground-muted/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Brand Statement */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                Three worlds.{" "}
                <span className="text-gradient-gold">One destination.</span>
              </h2>
              <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed">
                Dip & Dash brings together refined dining, next-generation gaming,
and professional snooker in a single, seamless experience.
Whether you’re here to dine, compete, or unwind —
every moment is crafted for comfort, quality, and style.

              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Experience Blocks */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid gap-8">
            {experiences.map((exp, index) => (
              <SectionReveal key={exp.id} delay={index * 0.15}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  className="card-premium group relative overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="relative w-full md:w-1/2 h-72 md:h-[500px] overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.8 }}
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card md:block hidden" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent md:hidden" />
                    </div>

                    {/* Content */}
                    <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                        exp.accent === "snooker" 
                          ? "bg-snooker/10 border border-snooker/20" 
                          : "bg-primary/10 border border-primary/20"
                      }`}>
                        <exp.icon size={28} className={exp.accent === "snooker" ? "text-snooker" : "text-primary"} />
                      </div>

                      <span className="text-sm uppercase tracking-wider text-foreground-muted font-medium mb-2">
                        {exp.subtitle}
                      </span>
                      <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                        {exp.title}
                      </h3>
                      <p className="text-foreground-secondary text-lg mb-8 max-w-md">
                        {exp.description}
                      </p>

                      <div>
                        <Link to={exp.link}>
                          <PremiumButton variant="secondary" icon>
                            View Details
                          </PremiumButton>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
  {/* Soft Background Accent */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

  <div className="container mx-auto px-6 relative z-10">
    <SectionReveal>
      <div className="max-w-2xl mx-auto text-center rounded-3xl border border-white/10 bg-white/[0.02] px-10 py-16 backdrop-blur-sm">

        {/* Title */}
        <h2 className="font-display text-3xl md:text-5xl font-semibold mb-6">
          Ready for the experience?
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-foreground-secondary mb-10 leading-relaxed">
          Download our app to order, book tables, and unlock exclusive rewards —
          all in one seamless experience.
        </p>

        {/* Button Group */}
        <div className="flex flex-col items-center gap-4">
          <PremiumButton
            variant="primary"
            size="lg"
            onClick={() => setIsModalOpen(true)}
          >
            Download the App
            <ArrowRight size={18} />
          </PremiumButton>

          {/* Micro Copy */}
          <span className="text-xs uppercase tracking-widest text-foreground-muted">
            Coming soon on Play Store
          </span>
        </div>

      </div>
    </SectionReveal>
  </div>
</section>


      <AppDownloadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        action="App download"
      />
    </PageLayout>
  );
};

export default Index;
