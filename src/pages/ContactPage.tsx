import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { submitLead, type LeadType } from '@/lib/leads';
import { enquiryContext, findVehicle, whatsappLink } from '@/lib/vehicle-enquiry';
import { vehicles } from '@/data/vehicles';

const TYPE_MAP: Record<string, LeadType> = { general: 'contact', viewing: 'test_drive', sell: 'sell_car' };
const inputClass = 'w-full min-h-12 bg-background text-foreground text-base rounded-xl px-4 py-3 border border-border focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none';

export default function ContactPage() {
  const [query] = useSearchParams();
  const context = enquiryContext(query);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const pending = useRef(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', enquiryType: context.enquiryType as string, vehicle: context.vehicle?.slug ?? '', message: '' });
  useEffect(() => {
    const next = enquiryContext(query);
    setForm(previous => ({ ...previous, enquiryType: next.enquiryType, vehicle: next.vehicle?.slug ?? '' }));
    setSubmitted(false);
  }, [query]);
  const vehicle = findVehicle(form.vehicle);
  // Preserve native keyboard behaviour; a tap on empty form space dismisses focus
  // without wiping values, and a tap on another field transfers focus normally.
  const dismissOnEmptyTap = (event: React.PointerEvent<HTMLFormElement>) => {
    if (event.pointerType !== 'touch') return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest('input,textarea,select,label,button,a')) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && active.matches('input,textarea')) active.blur();
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending.current) return;
    pending.current = true; setLoading(true); setErrorMessage('');
    try {
      await submitLead({
        type: TYPE_MAP[form.enquiryType] ?? 'contact',
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
        vehicle_id: vehicle?.id,
        vehicle_name: vehicle?.name,
        source: 'contact_page',
        metadata: vehicle ? { vehicle_slug: vehicle.slug, registration: vehicle.registration } : {},
      });
      setSubmitted(true);
      toast.success('Enquiry recorded');
    } catch {
      setErrorMessage('We could not record your enquiry. Your details are still here. Please try again, or call/WhatsApp us directly.');
    } finally {
      pending.current = false; setLoading(false);
    }
  };
  const update = (field: keyof typeof form, value: string) => setForm(previous => ({ ...previous, [field]: value }));

  return (
    <main className="min-h-screen pt-24 md:pt-28">
      <div className="container mx-auto px-4 md:px-8 py-6 md:py-12">
        <p className="text-accent font-heading font-semibold text-xs tracking-widest uppercase mb-2">Contact Blazin Bonnets</p>
        <h1 className="text-3xl md:text-5xl font-heading font-bold mb-3">{context.enquiryType === 'viewing' ? 'Request a viewing' : 'Send an enquiry'}</h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">We arrange viewings by appointment. Confirm availability, condition and location before travelling.</p>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-10">
          <div>
            {submitted ? (
              <section role="status" className="rounded-2xl bg-card border border-border p-6 sm:p-10">
                <CheckCircle2 className="w-12 h-12 text-green-400 mb-4" />
                <h2 className="text-2xl font-heading font-bold">Your request has been recorded.</h2>
                <p className="mt-3 text-muted-foreground">{vehicle ? `Vehicle: ${vehicle.name}.` : 'Thank you for your enquiry.'} This is not a confirmed appointment. Contact us directly if you need a prompt response.</p>
                <a href={whatsappLink(vehicle)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-4 text-accent font-semibold"><MessageCircle className="w-4 h-4" /> Open WhatsApp</a>
              </section>
            ) : (
              <form onPointerDown={dismissOnEmptyTap} onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-4 sm:p-6 space-y-4">
                <h2 className="font-heading font-bold text-xl">Your details</h2>
                <label className="block text-sm font-semibold">Enquiry type
                  <select value={form.enquiryType} onChange={e => update('enquiryType', e.target.value)} className={inputClass + ' mt-1.5'}>
                    <option value="general">General enquiry</option><option value="viewing">Request a viewing</option><option value="sell">Sell my car</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold">Vehicle of interest
                  <select value={form.vehicle} onChange={e => update('vehicle', e.target.value)} className={inputClass + ' mt-1.5'}>
                    <option value="">No specific vehicle</option>
                    {vehicles.filter(v => v.status !== 'sold').map(v => <option key={v.id} value={v.slug}>{v.name} · {v.registration}</option>)}
                  </select>
                </label>
                {vehicle && <p className="text-sm rounded-xl bg-background border border-border p-3 text-secondary-foreground">Selected: {vehicle.name} · {vehicle.registration}. Current price, condition and availability will be confirmed directly.</p>}
                <label className="block text-sm font-semibold">Your name
                  <input required minLength={2} maxLength={120} name="name" autoComplete="name" enterKeyHint="next" value={form.name} onChange={e => update('name', e.target.value)} className={inputClass + ' mt-1.5'} />
                </label>
                <label className="block text-sm font-semibold">Phone number
                  <input required type="tel" name="phone" inputMode="tel" autoComplete="tel" minLength={6} maxLength={40} enterKeyHint="next" value={form.phone} onChange={e => update('phone', e.target.value)} className={inputClass + ' mt-1.5'} />
                </label>
                <label className="block text-sm font-semibold">Email <span className="font-normal text-muted-foreground">(optional)</span>
                  <input type="email" name="email" inputMode="email" autoComplete="email" maxLength={254} enterKeyHint="next" value={form.email} onChange={e => update('email', e.target.value)} className={inputClass + ' mt-1.5'} />
                </label>
                <label className="block text-sm font-semibold">Message <span className="font-normal text-muted-foreground">(optional)</span>
                  <textarea rows={4} name="message" maxLength={2000} placeholder="What would you like to know? Include a preferred viewing time if relevant." value={form.message} onChange={e => update('message', e.target.value)} className={inputClass + ' mt-1.5 resize-y'} />
                </label>
                <p className="text-xs text-muted-foreground">These details are requested to handle your enquiry. Please do not include payment information or identity documents.</p>
                {errorMessage && <p role="alert" className="p-3 rounded-xl border border-primary/50 text-sm">{errorMessage}</p>}
                <button disabled={loading} type="submit" className="min-h-12 w-full rounded-xl bg-primary text-primary-foreground font-heading font-semibold px-4 disabled:opacity-60">{loading ? 'Recording request…' : 'Send enquiry'}</button>
              </form>
            )}
          </div>
          <aside className="rounded-2xl border border-border bg-card p-5 sm:p-7 h-fit">
            <h2 className="text-xl font-heading font-bold mb-4">Prefer to speak directly?</h2>
            <a href="tel:+447436624578" className="flex min-h-12 items-center gap-3 font-semibold"><Phone className="w-5 h-5 text-accent" /> 07436 624 578</a>
            <a href={whatsappLink(vehicle)} target="_blank" rel="noopener noreferrer" className="flex mt-2 min-h-12 items-center justify-center gap-2 rounded-xl bg-[#16803d] text-white font-semibold"><MessageCircle className="w-5 h-5" /> WhatsApp us</a>
            <div className="border-t border-border mt-6 pt-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <div><p className="font-semibold">Walsall, West Midlands</p><p className="text-sm text-muted-foreground mt-1">Viewing location is confirmed when we arrange your appointment. The company registered office is not advertised as a walk-in showroom.</p></div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
