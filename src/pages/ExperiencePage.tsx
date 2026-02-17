import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";

import heroImage from "@/assets/experience-ambience.jpg";
import foodImage from "@/assets/food-experience.jpg";
import gamingImage from "@/assets/gaming-ps5.jpg";
import snookerImage from "@/assets/snooker-table.jpg";

const experiences = [
  {
    id: 1,
    title: "Indulge",
    subtitle: "Dip & Dash Culinary Craft",
    description:
      "Bold flavors, premium ingredients, and thoughtfully crafted dishes. Dip & Dash brings modern dining to life — where every bite is designed to be memorable.",
    image: foodImage,
  },
  {
    id: 2,
    title: "Immerse",
    subtitle: "Next-Gen Gaming",
    description:
      "High-performance PlayStation 5 gaming in an immersive environment. Designed for casual play, competitive sessions, and unforgettable gaming moments.",
    image: gamingImage,
  },
  {
    id: 3,
    title: "Compete",
    subtitle: "Precision Snooker",
    description:
      "Professional snooker tables in a refined atmosphere. A space where focus, skill, and competition come together with timeless elegance.",
    image: snookerImage,
  },
];


const ExperiencePage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <PageLayout>
      <div ref={containerRef}>
        {/* Hero */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ scale: heroScale }}
            className="absolute inset-0"
          >
            <img
              src={heroImage}
              alt="LuxeLounge Experience"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-background/60" />

          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 text-center px-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
            >
              The
              <br />
              <span className="text-gradient-primary">Experience</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-xl text-foreground-secondary"
            >
              Scroll to explore
            </motion.p>
          </motion.div>
        </section>

        {/* Cinematic Sections */}
        {experiences.map((exp, index) => (
          <section
            key={exp.id}
            className="relative min-h-screen flex items-center"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <motion.div
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className="absolute inset-0"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className={`absolute inset-0 ${
                index % 2 === 0
                  ? "bg-gradient-to-r from-background via-background/80 to-transparent"
                  : "bg-gradient-to-l from-background via-background/80 to-transparent"
              }`} />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: "-200px" }}
                className={`max-w-xl ${index % 2 === 0 ? "" : "ml-auto text-right"}`}
              >
                <span className="inline-block text-sm uppercase tracking-widest text-foreground-muted mb-4 font-medium">
                  {exp.subtitle}
                </span>
                <h2 className="font-display text-6xl md:text-8xl font-bold mb-6">
                  {exp.title}
                </h2>
                <p className="text-2xl text-foreground-secondary leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </div>
          </section>
        ))}

        {/* Final Statement */}
        <section className="py-40 relative">
          <div className="container mx-auto px-6">
            <SectionReveal>
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">
                  This is{" "}
                  <span className="text-gradient-gold">Dip & Dash</span>
                </h2>
                <p className="text-xl md:text-2xl text-foreground-secondary leading-relaxed">
                  Three experiences. One space.
Dine, game, and compete in a lounge built for social moments,
premium entertainment, and unforgettable nights.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default ExperiencePage;
