import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-px max-w-3xl mx-auto py-32 text-center">
      <p className="text-brand-orange uppercase tracking-[0.2em] text-xs font-semibold mb-3">404</p>
      <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">Page not found</h1>
      <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="inline-block bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold px-6 py-3 rounded-full">Back to Home</Link>
    </section>
  );
}
