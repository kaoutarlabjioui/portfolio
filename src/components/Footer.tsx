import { Mail, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#222] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold gradient-text mb-3">
              Kaoutar Labjioui
            </h3>
            <p className="text-[#a1a1aa] text-sm">
              Full Stack Developer building scalable backend systems with Java &
              modern frontends.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#ededed] font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Skills", "Projects", "Experience", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-[#a1a1aa] hover:text-accent transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[#ededed] font-semibold mb-3">Connect</h4>
            <div className="flex items-center gap-4 mb-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a1a1aa] hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon width={20} height={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a1a1aa] hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon width={20} height={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-[#a1a1aa] hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail width={20} height={20} />
              </a>
            </div>
            <p className="text-[#a1a1aa] text-sm">{personalInfo.location}</p>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#a1a1aa] text-sm">
            &copy; {currentYear} Kaoutar Labjioui. All rights reserved.
          </p>
          <a
            href="https://github.com/kaoutarlabjioui"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a1a1aa] hover:text-accent transition-colors text-sm flex items-center gap-1"
          >
            View on GitHub <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
