import { motion } from "framer-motion";
import { Smartphone, Utensils, Gamepad2, Target, Gift, Star, Bell } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const appFeatures = [
  {
    icon: Utensils,
    title: "Order Food & Beverages",
    description: "Explore the Dip & Dash menu and order directly from your table",
  },
  {
    icon: Gamepad2,
    title: "Book PS5 Gaming",
    description: "Reserve next-gen gaming sessions with flexible time slots",
  },
  {
    icon: Target,
    title: "Snooker Reservations",
    description: "Book professional snooker tables for solo or group play",
  },
  {
    icon: Gift,
    title: "Rewards & Offers",
    description: "Earn points and unlock exclusive Dip & Dash benefits",
  },
  {
    icon: Star,
    title: "VIP Access",
    description: "Priority booking and premium lounge experiences",
  },
  {
    icon: Bell,
    title: "Instant Updates",
    description: "Get notified about new menu items, games, and events",
  },
];


const AppPage = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                Coming Soon
              </span>
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
  Dip & Dash{" "}
  <span className="text-gradient-primary">App</span>
</h1>

<p className="text-xl text-foreground-secondary max-w-lg mb-10 leading-relaxed">
  Your gateway to the complete Dip & Dash experience.
  Order food & beverages, book PS5 gaming and snooker sessions,
  and unlock exclusive rewards — all from one app.
</p>


              {/* Play Store Button */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative group cursor-not-allowed"
                  >
                    <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-surface border border-border">
                      <svg viewBox="0 0 24 24" className="w-8 h-8 text-foreground-secondary">
                        <path
                          fill="currentColor"
                          d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"
                        />
                      </svg>
                      <div className="text-left">
                        <span className="text-xs text-foreground-muted block">Get it on</span>
                        <span className="font-semibold text-foreground">Google Play</span>
                      </div>
                    </div>
                    {/* Coming Soon Badge */}
                    <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary">
                      <span className="text-xs font-semibold text-primary-foreground">Soon</span>
                    </div>
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="bg-surface border-border">
                  <p>Launching soon on Play Store</p>
                </TooltipContent>
              </Tooltip>
            </motion.div>

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative flex justify-center"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-secondary/30 blur-3xl scale-75" />
                
                {/* Phone Frame */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-72 h-[580px] bg-gradient-to-b from-surface to-card rounded-[3rem] p-3 border border-border shadow-2xl"
                >
                  {/* Screen */}
                  <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-surface rounded-b-2xl" />
                    
                    {/* App Content Preview */}
                    <div className="pt-12 px-6">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <p className="text-xs text-foreground-muted">Welcome back</p>
                          <h3 className="font-display font-semibold">Dip & Dash</h3>
<p className="text-xs text-foreground-muted">Food • Gaming • Snooker</p>

                        </div>
                        <div className="w-10 h-10 rounded-full bg-surface" />
                      </div>

                      {/* Quick Actions */}
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {[Utensils, Gamepad2, Target].map((Icon, i) => (
                          <div key={i} className="aspect-square rounded-2xl bg-surface flex items-center justify-center">
                            <Icon size={20} className="text-primary" />
                          </div>
                        ))}
                      </div>

                      {/* Cards */}
                      <div className="space-y-3">
                        <div className="h-24 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 p-4">
                          <span className="text-xs text-foreground-muted">Featured</span>
                          <p className="font-medium text-sm mt-1">New Seasonal Menu</p>
                        </div>
                        <div className="h-16 rounded-2xl bg-surface" />
                        <div className="h-16 rounded-2xl bg-surface" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                Everything in One App
              </h2>
              <p className="text-foreground-secondary max-w-xl mx-auto">
                Designed for seamless experiences. Every feature crafted for your convenience.
              </p>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appFeatures.map((feature, index) => (
              <SectionReveal key={feature.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="card-premium p-8 h-full"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <feature.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-foreground-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="card-premium p-12 md:p-20 text-center relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 bg-gradient-to-b from-primary/10 to-transparent" />
              
              <div className="relative z-10">
                <Smartphone size={48} className="mx-auto mb-6 text-primary" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                  Stay Updated
                </h2>
                <p className="text-foreground-secondary max-w-md mx-auto mb-8">
                  Be the first to know when our app launches. 
                  Follow us for updates and exclusive early access.
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <div className="px-6 py-3 rounded-xl bg-surface border border-border text-foreground-secondary">
                    @dipanddash
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </PageLayout>
  );
};

export default AppPage;
