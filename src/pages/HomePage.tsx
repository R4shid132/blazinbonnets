import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import VehicleCard from '@/components/VehicleCard';
import VehicleSearch from '@/components/VehicleSearch';
import { vehicles } from '@/data/vehicles';
import { enquiryPath, whatsappLink } from '@/lib/vehicle-enquiry';
import heroBg from '@/assets/hero-bg.jpg';

const steps = [
  { n: '01', title: 'Find the right car', copy: 'Browse the actual vehicle photos and recorded specifications. Compare the cars that fit your needs.' },
  { n: '02', title: 'Confirm the details', copy: 'Ask about current price, availability, MOT and condition before travelling.' },
  { n: '03', title: 'Arrange a viewing', copy: 'Request an appointment and agree the viewing location directly with us.' },
];

export default function HomePage() {
  const stock = vehicles.filter(vehicle => vehicle.status !== 'sold');
  return (
    <main className="min-h-screen">
      <section className="relative isolate overflow-hidden bg-background pt-24 md:pt-32 pb-10 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" className="h-full w-full object-cover opacity-25" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 text-xs font-heading font-semibold tracking-wide text-accent">
              <MapPin className="h-3.5 w-3.5" /> Independent used-car dealer · Walsall
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl leading-[1.06] sm:text-5xl lg:text-7xl font-heading font-extrabold tracking-tight">
              Find your next car.<br /><span className="text-gradient-gold">Make the right choice.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-secondary-foreground leading-relaxed">
              Explore Blazin Bonnets' used-car selection, compare vehicle details and speak directly to us. Viewings by appointment.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link to="/cars" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-heading font-semibold text-primary-foreground hover:bg-primary/90">
                Browse cars <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card/70 px-5 font-heading font-semibold text-foreground hover:border-accent">
                <MessageCircle className="h-4 w-4" /> Ask a question
              </a>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-7 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-accent" /> Actual vehicle photos</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-accent" /> Condition confirmed before viewing</span>
              <span className="flex items-center gap-1.5"><CalendarCheck className="w-4 h-4 text-accent" /> Direct appointments</span>
            </div>
          </div>
          <div className="mt-10"><VehicleSearch /></div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 py-12 md:py-16" aria-labelledby="featured-title">
        <div className="flex items-end justify-between gap-3 mb-6">
          <div>
            <p className="font-heading font-semibold text-xs tracking-widest uppercase text-accent mb-2">Explore the selection</p>
            <h2 id="featured-title" className="text-3xl md:text-4xl font-heading font-bold">Current vehicle listings</h2>
            <p className="mt-2 text-sm text-muted-foreground">Guide prices and recorded details are subject to confirmation.</p>
          </div>
          <Link to="/cars" className="hidden sm:inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-accent">View all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
          {stock.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
        <Link to="/cars" className="sm:hidden mt-5 inline-flex min-h-12 items-center gap-2 font-heading font-semibold text-accent">View all cars <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
          <p className="text-accent font-heading font-semibold text-xs tracking-widest uppercase mb-2">Simple and straightforward</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8">Your next steps</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map(step => <article key={step.n} className="rounded-2xl border border-border bg-background p-6">
              <span className="text-accent font-heading font-semibold text-sm">{step.n}</span>
              <h3 className="mt-3 text-lg font-heading font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="rounded-2xl md:rounded-3xl border border-border bg-gradient-to-br from-card to-background p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-accent font-heading font-semibold text-xs tracking-widest uppercase">Speak to Blazin Bonnets</p>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mt-2">Ready to have a closer look?</h2>
            <p className="text-muted-foreground mt-2">Ask about the car you like and arrange a viewing once its details are confirmed.</p>
          </div>
          <Link to={enquiryPath()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 bg-primary text-primary-foreground font-heading font-semibold shrink-0">
            Request viewing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
