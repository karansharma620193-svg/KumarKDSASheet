import { useState } from "react";

const CTAFooterSection = () => {
  const footerLinks = {
    Topics: [
      "Arrays & Hashing",
      "Trees & Graphs",
      "Dynamic Programming",
      "System Design",
    ],
    Resources: [
      "Problem Sheet",
      "Solutions",
      "Editorials",
      "Video Explanations",
    ],
    Community: ["Discord", "Leaderboard", "Study Groups", "Contests"],
  };

  return (
    <div className="font-['Georgia','Times_New_Roman',serif] bg-[#0a0a0f]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=IBM+Plex+Mono:wght@300;400;500&display=swap');

        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 30px) scale(1.05); }
        }

        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, -40px) scale(1.08); }
        }

        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateY(-120px) scale(0); opacity: 0; }
        }

        .animate-drift1 { animation: drift1 12s ease-in-out infinite; }
        .animate-drift2 { animation: drift2 15s ease-in-out infinite; }
        .animate-floatUp { animation: floatUp var(--duration) var(--delay) ease-in infinite; }
      `}</style>

      {/* CTA Section */}

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#1a1a2a] to-transparent" />

      {/* Footer - Clearly Separated */}
      <footer className="bg-[#06060a] pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16">
            {/* Brand Column - Takes 2 columns on lg screens */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-green-500 rounded-sm" />
                </div>
                <span className="font-['Playfair_Display',serif] text-2xl font-bold text-white">
                  DSA Sheet
                </span>
              </div>
              <p className="font-['IBM_Plex_Mono',monospace] text-sm text-[#555568] leading-relaxed max-w-sm mb-6">
                The structured path to mastering data structures and algorithms
                — built for engineers, by engineers.
              </p>
              <div className="flex gap-4">
                {["Twitter", "LinkedIn", "GitHub"].map((name) => (
                  <a
                    key={name}
                    href="#"
                    className="text-[#333345] hover:text-green-500 transition-colors duration-200 text-sm font-['IBM_Plex_Mono',monospace]"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold tracking-[0.2em] uppercase text-green-500 mb-6">
                  {category}
                </h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-['IBM_Plex_Mono',monospace] text-sm text-[#555568] hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                      >
                        <span className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-lg leading-none">
                          →
                        </span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[#1a1a2a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-['IBM_Plex_Mono',monospace] text-xs text-[#333345]">
              © 2026 DSA Sheet. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a
                href="#"
                className="font-['IBM_Plex_Mono',monospace] text-xs text-[#333345] hover:text-green-500 transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-['IBM_Plex_Mono',monospace] text-xs text-[#333345] hover:text-green-500 transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="font-['IBM_Plex_Mono',monospace] text-xs text-[#333345] hover:text-green-500 transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CTAFooterSection;
