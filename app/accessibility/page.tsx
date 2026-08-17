import type { Metadata } from "next";
import { Contrast, Keyboard, Moon, Ruler, TextCursorInput, Type } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "CivicFind's accessibility features — keyboard navigation, screen-reader support, high contrast, large text, reduced motion, voice search and simple language."
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Accessibility"
        title="Built for everyone"
        description="Accessibility is part of the core design — not an afterthought. The map is always accompanied by a list, and every feature works without a mouse."
      />
      <div className="section-pad pt-12">
        <div className="container-civic space-y-12">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: Keyboard, title: "Keyboard navigation", body: "Every control is reachable by Tab, activatable by Enter, and closable with Esc. Focus indicators are always visible." },
              { Icon: Ruler, title: "Screen-reader friendly", body: "Semantic landmarks, ARIA labels, live regions for search and chat, and meaningful alt text throughout." },
              { Icon: Moon, title: "Reduced motion", body: "Animations respect your system preference automatically and can be disabled explicitly from the accessibility panel." },
              { Icon: Contrast, title: "High contrast", body: "A high-contrast mode strengthens borders and contrast for low-vision users." },
              { Icon: Type, title: "Large text", body: "One click scales the entire interface up for comfortable reading." },
              { Icon: TextCursorInput, title: "Simple language", body: "A simple-language mode increases line spacing and keeps copy plain. Official and legal information always links to the authoritative source." }
            ].map(({ Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="card-civic card-civic-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy-600">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <div className="rounded-2xl border border-navy-900/8 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-900">Voice search</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-600">
                Search and the Civic AI chat accept voice input where the browser supports the Web Speech API. Voice
                input is processed on your device by the browser and supports multilingual recognition depending on your
                browser and system.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-navy-900/8 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-900">Map alternatives</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-600">
                The map is never the only way to discover an office. Every map screen has a list view, search works
                without location, and office results are always available as accessible cards with links and directions.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h2 className="text-base font-bold text-amber-900">Feedback</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-amber-900/85">
                We aim for WCAG 2.2 AA. If you encounter an accessibility barrier, please report it through the Report
                Incorrect Information button on any page or contact the project maintainers.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
