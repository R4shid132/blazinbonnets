import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { submitLead } from '@/lib/leads';

export default function SellYourCarPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', make: '', model: '', year: '', mileage: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitLead({
        type: 'sell_car',
        name: form.name,
        phone: form.phone,
        email: form.email,
        vehicle_name: `${form.make} ${form.model} ${form.year}`.trim(),
        message: `Mileage: ${form.mileage}`,
        source: 'sell_your_car',
        metadata: { make: form.make, model: form.model, year: form.year, mileage: form.mileage },
      });
      setSubmitted(true);
      toast.success('Valuation request recorded');
    } catch {
      toast.error('Could not record your request. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-muted text-foreground text-base rounded-xl px-4 py-3 min-h-12 border border-border focus:border-primary focus:outline-none font-body placeholder:text-muted-foreground";

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Request Submitted!</h2>
          <p className="text-muted-foreground">Your request has been recorded; a valuation has not been confirmed.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-accent font-heading font-semibold text-xs tracking-widest uppercase mb-2">Sell Your Car</p>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Get a <span className="text-primary">Free Valuation</span>
            </h1>
            <p className="text-secondary-foreground mb-8">
              Looking to sell or part-exchange your vehicle? Fill in the form below and we can review your request.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="gradient-card rounded-lg border border-border p-6 md:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required autoComplete="name" aria-label="Your name" placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className={inputClass} />
              <input required type="email" autoComplete="email" aria-label="Email address" placeholder="Email Address" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className={inputClass} />
              <input required type="tel" inputMode="tel" autoComplete="tel" minLength={6} maxLength={40} aria-label="Phone number" placeholder="Phone Number" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className={inputClass} />
              <input required aria-label="Vehicle make" placeholder="Vehicle Make" value={form.make} onChange={e => setForm(f => ({...f, make: e.target.value}))} className={inputClass} />
              <input required aria-label="Vehicle model" placeholder="Model" value={form.model} onChange={e => setForm(f => ({...f, model: e.target.value}))} className={inputClass} />
              <input required aria-label="Vehicle year" inputMode="numeric" placeholder="Year" value={form.year} onChange={e => setForm(f => ({...f, year: e.target.value}))} className={inputClass} />
              <input required aria-label="Vehicle mileage" inputMode="numeric" placeholder="Mileage" value={form.mileage} onChange={e => setForm(f => ({...f, mileage: e.target.value}))} className={inputClass} />
            </div>

            <p className="text-sm text-muted-foreground">Your request will be recorded. A purchase or valuation is not guaranteed. Do not send payment details or identity documents.</p>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary text-primary-foreground font-heading font-semibold rounded-md hover:glow-red transition-all disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Get Vehicle Valuation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
