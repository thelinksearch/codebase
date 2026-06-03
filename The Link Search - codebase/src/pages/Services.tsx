import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { Briefcase, Search, Users, Check, ClipboardList, UserCheck, Handshake, Sparkles } from "lucide-react";
import processBg from "@/assets/process-bg.jpg";

const services = [
  {
    icon: Briefcase,
    title: "Direct Hire",
    desc: "Permanent placement services for full-time roles. We manage the search end-to-end, delivering vetted candidates ready to make an impact from day one.",
    bullets: ["Targeted candidate sourcing", "Thorough screening & assessment", "Interview Coordination", "Replacement Guarantee"],
  },
  {
    icon: Search,
    title: "Career Consultation",
    desc: "For the \"yellow light\" candidates, who are not unhappy in their current role, but interested in seeing what else is potentially out there.",
    bullets: ["Resume Review", "Salary & Market Insights", "Confidential Introductions", "Long-term Planning"],
  },
  {
    icon: Users,
    title: "Job Seekers",
    desc: "For those who are actively seeking a new position, we'll look to provide you with multiple options, quickly and efficiently.",
    bullets: ["Skip the application process", "Interview Preparation", "Offer negotiation support", "Onboarding Guidance"],
  },
];

const steps = [
  { icon: ClipboardList, title: "Discovery", desc: "We start by understanding your business, culture, and the role inside-out; beyond the job description." },
  { icon: Search, title: "Sourcing", desc: "We activate our network and proactively target top performers in the market who match your needs." },
  { icon: UserCheck, title: "Screening", desc: "Every candidate is interviewed and assessed before you ever see a resume." },
  { icon: Handshake, title: "Introduction", desc: "We coordinate interviews, share insights, and guide both sides through honest, productive conversations." },
  { icon: Sparkles, title: "Offer & Onboarding", desc: "We support offer negotiation and stay connected through the start date to ensure a smooth transition." },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Recruiting solutions that fit how you hire."
        subtitle="From a single key hire to scaling an entire team, we have the right approach."
      />

      <section className="container-px max-w-[1300px] mx-auto py-16 md:py-20 space-y-px bg-gray-200">
        {services.map(({ icon: Icon, title, desc, bullets }, i) => (
          <div key={title} className="grid md:grid-cols-12 gap-8 items-start bg-white p-8 md:p-10">
            <div className="md:col-span-4">
              <div className="text-brand-orange font-bold text-xs tracking-eyebrow mb-6">0{i + 1} — Service</div>
              <Icon size={32} className="text-brand-blue mb-6" />
              <h2 className="display text-2xl md:text-3xl text-brand-ink leading-[1.05]">{title}</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-lg text-gray-600 leading-relaxed mb-8">{desc}</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-brand-ink border-t border-gray-100 pt-3">
                    <Check size={16} className="text-brand-orange mt-1 shrink-0" />
                    <span className="text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="relative text-white py-16 md:py-20 overflow-hidden">
        <img
          src={processBg}
          alt=""
          loading="lazy"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-blue/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/70 via-brand-blue/60 to-brand-blue/80" />
        <div className="absolute top-6 right-6 l-bracket-tr hidden md:block z-10" />
        <div className="absolute bottom-6 left-6 l-bracket hidden md:block z-10" />
        <div className="container-px max-w-[1100px] mx-auto relative z-10">
          <div className="text-center mb-10">
            <p className="eyebrow !text-white justify-center mx-auto mb-3">Our Process</p>
            <h2 className="display text-2xl md:text-3xl lg:text-4xl leading-[1.1] max-w-2xl mx-auto">
              A clear, deliberate path from search to start date.
            </h2>
          </div>
          <div className="space-y-px bg-white/10 backdrop-blur-sm">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="grid md:grid-cols-12 gap-6 items-start bg-brand-blue/40 backdrop-blur-sm p-5 md:p-7">
                <div className="md:col-span-3">
                  <div className="text-brand-orange font-bold text-xs tracking-eyebrow mb-2">STEP 0{i + 1}</div>
                  <Icon size={22} className="text-brand-orange" />
                </div>
                <div className="md:col-span-9">
                  <h3 className="display text-xl md:text-2xl text-white mb-2 leading-[1.05]">{title}</h3>
                  <p className="text-white/90 leading-relaxed text-base">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
