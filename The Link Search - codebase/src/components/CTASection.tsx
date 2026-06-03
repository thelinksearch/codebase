import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-brand-ink text-white relative overflow-hidden">
      <div className="absolute top-6 right-6 l-bracket-tr" />
      <div className="absolute bottom-6 left-6 l-bracket" />
      <div className="container-px max-w-[1400px] mx-auto py-14 md:py-20 text-center">
        <p className="eyebrow justify-center mx-auto mb-4">Let's Connect</p>
        <h2 className="display text-xl md:text-2xl lg:text-3xl text-white max-w-2xl mx-auto leading-[1.1]">
          Build the team that builds your future.
        </h2>
        <p className="text-white/70 mt-4 max-w-lg mx-auto text-sm md:text-base">
          Whether you're hiring or seeking your next role, we connect the right people with the right opportunities.
        </p>
        <Link to="/contact" className="btn-primary mt-6">
          Start the Conversation <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
