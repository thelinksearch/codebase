import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Users, Search, Building2, DollarSign } from "lucide-react";
import CTASection from "@/components/CTASection";
import heroImg from "@/assets/hero-business.jpg";
import meetingImg from "@/assets/about-meeting.jpg";

const services = [
  { icon: Briefcase, title: "Direct Hire", desc: "Permanent placements built for long-term fit and growth." },
  { icon: Search, title: "Career Consultation", desc: "Expert guidance on resumes, salary insights, and long-term planning." },
  { icon: Users, title: "Job Seekers", desc: "Providing active job seekers with multiple options quickly and efficiently." },
];

const industries = [
  { icon: Building2, label: "INSURANCE" },
  { icon: DollarSign, label: "FINANCE" },
];

const steps = [
  { n: "01", title: "Discover", desc: "We learn your culture, goals, and what 'great' looks like for your team." },
  { n: "02", title: "Source", desc: "We tap our network and target market to identify the strongest candidates." },
  { n: "03", title: "Connect", desc: "We introduce vetted talent and guide every conversation through to offer." },
];

export default function Home() {
  return (
    <>
      {/* Hero — full-bleed editorial */}
      <section className="relative h-[100vh] min-h-[640px] flex items-center justify-center text-white overflow-hidden">
        <img
          src={heroImg}
          alt="Executives meeting in a modern corporate office"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/70 via-brand-ink/50 to-brand-ink/80" />
        <div className="absolute top-32 right-10 l-bracket-tr hidden md:block" />
        <div className="absolute bottom-16 left-10 l-bracket hidden md:block" />

        <div className="relative container-px max-w-[1100px] mx-auto text-center fade-up">
          <p className="eyebrow justify-center mx-auto mb-7 text-base">Recruiting & Staffing</p>
          <h1 className="display text-xl sm:text-2xl md:text-3xl lg:text-5xl leading-[1.15] max-w-3xl mx-auto text-center">
            <span className="block">The connection between talent</span>
            <span className="block">and opportunity.</span>
          </h1>
          <p className="mt-7 text-base md:text-lg text-white/80 max-w-xl mx-auto">
            The Link partners with growing companies and ambitious professionals to build teams that last.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/about" className="btn-primary w-full sm:w-auto justify-center">
              About The Link <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn-ghost w-full sm:w-auto justify-center">Our Services</Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="container-px max-w-[1100px] mx-auto py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="display text-2xl md:text-3xl leading-[1.05] text-brand-ink">
              Recruiting built on real relationships.
            </h2>
          </div>
          <div className="md:col-span-7 md:pt-3">
            <p className="text-base text-gray-600 leading-relaxed">
              We believe great hires come from genuine alignment, not just resume matching.
              The Link brings a thoughtful, executive approach to every search, treating every candidate and client with the care they deserve.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-brand-orange uppercase text-xs tracking-eyebrow font-bold hover:gap-3 transition-all">
              About The Link <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#f6f5f2] py-16 md:py-20">
        <div className="container-px max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-xl">
              <p className="eyebrow mb-5">What We Do</p>
              <h2 className="display text-2xl md:text-4xl lg:text-5xl text-brand-ink leading-[1.05]">
                Services tailored to your goals.
              </h2>
            </div>
            <Link to="/services" className="hidden md:inline-flex text-brand-orange uppercase text-xs tracking-eyebrow font-bold items-center gap-2 hover:gap-3 transition-all">
              All Services <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-gray-200">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="bg-white p-10 hover:bg-brand-blue hover:text-white transition-colors group">
                <div className="text-brand-orange font-bold text-xs tracking-eyebrow mb-8">0{i + 1}</div>
                <Icon className="text-brand-blue group-hover:text-brand-orange transition-colors mb-6" size={32} />
                <h3 className="display text-xl md:text-2xl lg:text-3xl text-brand-ink group-hover:text-white mb-3">{title}</h3>
                <p className="text-gray-600 group-hover:text-white/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="md:hidden mt-8 flex justify-center">
            <Link to="/services" className="text-brand-orange uppercase text-xs tracking-eyebrow font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
              All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries — split image */}
      <section className="grid md:grid-cols-2 items-stretch">
        <div className="relative hidden md:block min-h-[280px]">
          <img src={meetingImg} alt="Two professionals in conversation" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="bg-brand-blue text-white p-10 md:p-14 flex flex-col justify-center relative">
          <div className="absolute top-8 right-8 l-bracket-tr" />
          <p className="eyebrow !text-white mb-5">Industries</p>
          <h2 className="display text-2xl md:text-3xl leading-[1.05] mb-8">
            Specialized expertise across sectors.
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
            {industries.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-white/90 border-b border-white/15 pb-3">
                <Icon size={18} className="text-brand-orange shrink-0" />
                <span className="text-sm uppercase tracking-wider font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>




      <CTASection />
    </>
  );
}
