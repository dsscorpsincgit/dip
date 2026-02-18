
import { Link, useLocation } from "react-router-dom";

import brandLogo from "../../assets/DipandDashnew.jpeg";

const footerLogoConfig = {
  "/": {
    logo: brandLogo,
    title: "Dip & Dash",
    subtitle: "A S INTERNATIONAL DYMANIC ASSOCIATES PRIVATE LIMITED",
    description: `
Dip & Dash is a modern lifestyle destination combining premium food, next-gen gaming, and professional snooker. Designed for people who value quality experiences under one roof.
    `,
  },

  "/food": {
    logo: brandLogo,
    title: "Dip & Dash",
    subtitle: "A S INTERNATIONAL DYMANIC ASSOCIATES PRIVATE LIMITED",
    description: `
Dip & Dash is a contemporary food brand under A S INTERNATIONAL DYMANIC ASSOCIATES PRIVATE LIMITED, focused on bold flavors, fresh ingredients, and elevated casual dining. Every plate is crafted for quality, taste, and consistency.
    `,
  },

  "/games": {
    logo: brandLogo,
    title: "Dip & Dash Gaming",
    subtitle: "Next-Gen Play",
    description: `
Dip & Dash Gaming delivers immersive PlayStation 5 experiences with premium setups, competitive environments, and social play.Built for gamers who demand performance and atmosphere.
    `,
  },
};


export const Footer = () => {
  
  const location = useLocation();

  const currentConfig =
    footerLogoConfig[location.pathname as keyof typeof footerLogoConfig] ||
    footerLogoConfig["/"];

  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-6">
  <img
    src={currentConfig.logo}
    alt={currentConfig.subtitle}
    className="h-14 w-auto object-contain"
  />

  <div className="leading-tight">
    <div className="font-display font-semibold text-lg text-white">
      {currentConfig.title}
    </div>
    <div className="text-sm text-primary tracking-wide">
      {currentConfig.subtitle}
    </div>
  </div>
</Link>
<p className="text-foreground-secondary max-w-md leading-relaxed whitespace-pre-line">
  {currentConfig.description}
</p>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-sm uppercase tracking-wider text-foreground-muted">
              Explore
            </h4>
            <ul className="space-y-3">
              {["Food & Drinks", "PS5 Gaming", "Snooker", "Experience"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-foreground-secondary hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-sm uppercase tracking-wider text-foreground-muted">
              Mobile App
            </h4>
            <p className="text-foreground-secondary text-sm mb-4">
              Launching soon on Play Store
            </p>
            <div className="w-32 h-10 rounded-lg bg-surface border border-border flex items-center justify-center">
              <span className="text-xs text-foreground-muted">Coming Soon</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border-subtle mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-foreground-muted">
                © 2026 Dip & Dash. All rights reserved.
              </p>
              <p className="text-xs text-foreground-muted mt-2">
                Dip & Dash is a brand of <span className="font-medium">A S INTERNATIONAL DYMANIC ASSOCIATES PRIVATE LIMITED</span>
              </p>
              <p className="text-xs text-foreground-muted opacity-70">
                Entity ID: 1101547700000092436
              </p>
            </div>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-foreground-muted hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
