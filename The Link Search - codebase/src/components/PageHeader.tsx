import heroImg from "@/assets/about-meeting.jpg";

interface Props { eyebrow?: string; title: string; subtitle?: string; image?: string; }

export default function PageHeader({ eyebrow, title, subtitle, image = heroImg }: Props) {
  return (
    <section className="relative h-[60vh] min-h-[460px] flex items-center justify-center text-white overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-brand-ink/70" />
      <div className="absolute top-28 right-10 l-bracket-tr hidden md:block" />
      <div className="absolute bottom-10 left-10 l-bracket hidden md:block" />
      <div className="relative container-px max-w-[1100px] mx-auto text-center fade-up pt-20">
        {eyebrow && <p className="eyebrow justify-center mx-auto mb-6">{eyebrow}</p>}
        <h1 className="display text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">{title}</h1>
        {subtitle && <p className="mt-6 text-base md:text-lg text-white/80 max-w-2xl mx-auto whitespace-pre-line">{subtitle}</p>}
      </div>
    </section>
  );
}
