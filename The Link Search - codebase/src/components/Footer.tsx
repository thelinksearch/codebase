import { Link } from "react-router-dom";
import logo from "@/assets/the-link-icon.png";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-gray-300 mt-0 relative">
      
      <div className="container-px max-w-[1400px] mx-auto pt-20 pb-10 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="The Link" className="h-10 w-auto" />
            <span className="font-extrabold text-white tracking-[0.2em] text-sm">THE LINK</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
            Connecting exceptional talent with the companies that need them most.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-brand-orange mb-5">Navigate</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-brand-orange transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">Services</Link></li>
            
            <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-brand-orange mb-5">Contact</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3"><Mail size={16} className="text-brand-orange" /> hello@thelinksearch.com</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-brand-orange" /> (407) 408-2282</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-px max-w-[1400px] mx-auto py-6 text-xs text-gray-500 flex flex-col md:flex-row justify-between gap-2 uppercase tracking-eyebrow">
          <span>© 2026 The Link Search Group, LLC</span>
          <span>Recruiting & Staffing</span>
        </div>
      </div>
    </footer>
  );
}
