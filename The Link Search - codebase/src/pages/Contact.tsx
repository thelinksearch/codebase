import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's start a conversation."
        subtitle="Whether you're hiring or exploring your next move, we'd love to hear from you."
      />

      <section className="container-px max-w-[1300px] mx-auto py-28 md:py-36 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <div className="bg-brand-blue text-white p-10 md:p-12 relative overflow-hidden h-full">
            <div className="absolute top-6 right-6 l-bracket-tr" />
            <p className="eyebrow !text-white mb-5">Get in Touch</p>
            <h2 className="display text-3xl md:text-4xl leading-[1.05] mb-5">Reach out directly.</h2>
            <p className="text-white/80 leading-relaxed mb-10">
              Send us a message or contact us directly.
            </p>
            <ul className="space-y-6 border-t border-white/20 pt-8">
              {[
                { Icon: Mail, label: "Email", value: "hello@thelinksearch.com" },
                { Icon: Phone, label: "Phone", value: "(407) 408-2282" },
                { Icon: MapPin, label: "Office", value: "Available nationwide" },
              ].map(({ Icon, label, value }) => (
                <li key={label} className="flex items-start gap-5 border-b border-white/15 pb-6">
                  <Icon size={20} className="text-brand-orange mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-eyebrow text-white/60 font-semibold mb-1">{label}</p>
                    <p className="font-medium text-white text-lg">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="bg-[#f6f5f2] p-10 md:p-14 space-y-6">
            {submitted ? (
              <div className="text-center py-16">
                <p className="eyebrow justify-center mx-auto mb-5">Message Sent</p>
                <h3 className="display text-3xl md:text-4xl text-brand-ink mb-3">Thank you.</h3>
                <p className="text-gray-600">We've received your message and will be in touch shortly.</p>
              </div>
            ) : (
              <>
                <p className="eyebrow mb-2">Send a Message</p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <Field label="Full Name" name="name" required />
                  <Field label="Email" type="email" name="email" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <Field label="Company" name="company" />
                  <div>
                    <label className="block text-[11px] uppercase tracking-eyebrow font-semibold text-brand-ink mb-2">I am a...</label>
                    <select className="w-full bg-white border-b-2 border-gray-300 px-0 py-3 focus:border-brand-orange focus:outline-none">
                      <option>Hiring company</option>
                      <option>Job-seeking candidate</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-eyebrow font-semibold text-brand-ink mb-2">Message</label>
                  <textarea required rows={5} className="w-full bg-white border-b-2 border-gray-300 px-0 py-3 focus:border-brand-orange focus:outline-none resize-none" placeholder="Tell us a bit about what you're looking for..." />
                </div>
                <button type="submit" className="btn-primary mt-4">
                  Send Message <ArrowRight size={14} />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-[11px] uppercase tracking-eyebrow font-semibold text-brand-ink mb-2">{label}</label>
      <input id={name} name={name} type={type} required={required} className="w-full bg-white border-b-2 border-gray-300 px-0 py-3 focus:border-brand-orange focus:outline-none" />
    </div>
  );
}
