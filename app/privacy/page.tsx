import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "CivicFind's privacy policy — what we collect, what we never collect, and how your data is handled."
};

const SECTIONS = [
  {
    title: "What we collect",
    body: "CivicFind collects only what you choose to provide: an email and name if you create a My CivicFind account, saved offices/services, and recent searches. Passwords are stored only as salted scrypt hashes — we can never read them."
  },
  {
    title: "What we never collect",
    body: "We do not collect Aadhaar numbers, bank details, passport numbers, or any other sensitive government identifier. We do not request document uploads and never process applications."
  },
  {
    title: "Location",
    body: "Location is requested only when you explicitly ask for nearby results (e.g. “Find Offices Near Me”). It is used on your device to sort results by distance and is never stored on our servers. Denying location never blocks other features — you can search by city, district or PIN instead."
  },
  {
    title: "Cookies & sessions",
    body: "A signed session cookie keeps you signed in to My CivicFind. It is httpOnly, SameSite=Lax and contains no personal information beyond a session identifier. We do not use third-party advertising trackers."
  },
  {
    title: "Community reports",
    body: "If you submit a correction report, we store the details you provide (optionally including a contact email if you choose to leave one) to review and improve records."
  },
  {
    title: "Your rights",
    body: "You can delete saved items at any time, sign out of your session, or email the address on the contact page to request deletion of your account data. This is a demonstration platform: contact the project maintainers for any data request."
  },
  {
    title: "Third-party services",
    body: "The map uses OpenStreetMap tiles and directions open in Google Maps. External sites (official government portals, helplines) are governed by their own privacy policies. CivicFind is not responsible for external sites."
  }
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        description="Clear and simple: CivicFind collects almost nothing, never asks for sensitive identifiers, and is transparent about what it does with your data."
      />
      <div className="section-pad pt-12">
        <div className="container-civic max-w-3xl space-y-6">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.05, 0.3)}>
              <div className="card-civic p-6">
                <h2 className="text-base font-bold text-navy-900">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal>
            <p className="text-xs text-navy-400">Last updated: August 2026. This is a demonstration platform; this policy is provided for product preview purposes.</p>
          </Reveal>
        </div>
      </div>
    </>
  );
}
