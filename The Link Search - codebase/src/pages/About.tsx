import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { HeartHandshake, MessageCircle, Link2 } from "lucide-react";

const values = [
  { icon: HeartHandshake, title: "Relationships First", desc: "We invest in long-term partnerships, not transactions. Every introduction is a reflection of our reputation." },
  { icon: MessageCircle, title: "Honest Communication", desc: "We provide transparent, straightforward feedback throughout the entire search process." },
  { icon: Link2, title: "Meaningful Connections", desc: "We connect people whose goals, values, and capabilities truly align; not just resumes that match." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="In the business of building careers and companies."
        subtitle={"The Link takes a relationship-driven approach to recruiting, focused on a\nlong-term fit rather than quick placements."}
      />

      {/* Our Philosophy */}
      <section className="bg-brand-cream py-20 md:py-28 relative overflow-hidden">
        
        <div className="absolute bottom-10 right-10 l-bracket scale-x-[-1]" />
        <div className="container-px max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-5">
              <p className="eyebrow mb-5 text-xs">Our Philosophy</p>
              <h2 className="display md:text-4xl lg:text-5xl leading-[1.05] text-brand-ink text-5xl">
                Genuine partnerships built on honesty and trust.
              </h2>
            </div>
            <div className="md:col-span-7 md:pt-2 relative">
              <span aria-hidden className="display absolute -top-8 -left-2 md:-top-10 md:-left-6 text-7xl md:text-8xl leading-none text-brand-orange/30 select-none">“</span>
              <p className="text-lg md:text-xl text-brand-ink/80 leading-relaxed relative">
                The company was founded with the intention to promote honest and efficient partnerships between candidates and companies alike. Throughout the process, whether it's a resume review, evaluating a job description, talking through the interviews, offer negotiations, etc. — you can count on us to give you our genuine consultation, positive or negative. We recognize that this is ultimately your&nbsp;career or hiring decision, and that our role is to facilitate and provide solutions to the best of our ability. If this resonates with you, please don't hesitate to give us a call!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Owner */}
      <section className="bg-brand-charcoal py-28 md:py-36 relative overflow-hidden">
        <div className="absolute top-10 left-10 l-bracket-tr scale-x-[-1]" />
        <div className="container-px max-w-[1200px] mx-auto">
          {/* Mobile: title above picture */}
          <div className="md:hidden mb-12">
            <p className="eyebrow mb-5">Meet the Owner</p>
            <h2 className="display text-4xl leading-[1.05] text-white mb-3">
              Sabba Sharifi
            </h2>
            <p className="text-brand-orange uppercase text-xs tracking-eyebrow font-bold">
              Founder & Owner
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] bg-white/10 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm uppercase tracking-eyebrow">
                  Photo Coming Soon
                </div>
                <div className="absolute -bottom-2 -right-2 l-bracket-tr" />
              </div>
            </div>
            <div className="md:col-span-7">
              {/* Desktop: title in the text column */}
              <div className="hidden md:block">
                <p className="eyebrow mb-5">Meet the Owner</p>
                <h2 className="display text-4xl md:text-5xl leading-[1.05] text-white mb-3">
                  Sabba Sharifi
                </h2>
                <p className="text-brand-orange uppercase text-xs tracking-eyebrow font-bold mb-8">
                  Founder & Owner
                </p>
              </div>
              <p className="text-lg text-white/80 leading-relaxed">
                Born and raised in Orlando, FL, Sabba brings over 13 years of recruiting experience to The Link. Having helped over 500 successful career transitions throughout this time, he has significant experience with the hiring process ranging from local to national companies, and a wide variety of entry to executive roles. Whether you're a company looking to hire, or a professional looking to simply evaluate the market, he is well equipped to support your needs. In his free time, he enjoys playing golf, fitness, and spending time with his wife, Sally, and their pitbull Daisy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-blue text-white py-12 md:py-24 relative overflow-hidden">
        <div className="absolute top-10 right-10 l-bracket-tr" />
        <div className="absolute bottom-10 left-10 l-bracket" />
        <div className="container-px max-w-[1400px] mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <p className="eyebrow justify-center mx-auto mb-4 md:mb-5">Our Mission</p>
            <h2 className="display text-2xl md:text-4xl lg:text-5xl leading-[1.05] max-w-3xl mx-auto">
              Connecting talented people with companies where they'll do their best work.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-brand-blue p-6 md:p-10">
                <Icon className="text-brand-orange mb-4 md:mb-6" size={24} />
                <h3 className="display text-xl md:text-2xl text-white mb-2 md:mb-3">{title}</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
