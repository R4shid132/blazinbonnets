import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Gauge, Fuel, Cog, FileText, Shield, Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import { getMotEvidence, vehicles } from '@/data/vehicles';
import { enquiryPath, whatsappLink } from '@/lib/vehicle-enquiry';
import MediaCarousel, { buildMediaItems } from '@/components/MediaCarousel';

export default function VehicleDetailPage() {
  const { slug } = useParams();
  const vehicle = vehicles.find(v => v.slug === slug);

  if (!vehicle) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground mb-4">Vehicle Not Found</h1>
          <Link to="/cars" className="text-primary font-heading font-semibold hover:underline">
            ← Back to inventory
          </Link>
        </div>
      </div>
    );
  }

  const mot = getMotEvidence(vehicle);
  const details = [
    { icon: Calendar, label: 'Year', value: vehicle.year },
    { icon: Gauge, label: 'Recorded miles', value: `${vehicle.mileage.toLocaleString()} miles` },
    { icon: Fuel, label: 'Fuel', value: vehicle.fuelType },
    { icon: Cog, label: 'Transmission', value: vehicle.transmission },
    { icon: FileText, label: 'Registration', value: vehicle.registration },
    { icon: Shield, label: 'Condition', value: vehicle.condition },
  ];


  return (
    <div className="min-h-screen pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <Link to="/cars" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Hero media carousel */}
              <div className="mb-6">
                {(() => {
                  const media = buildMediaItems(vehicle.images, vehicle.videos);
                  if (media.length === 0) {
                    return (
                      <div className="aspect-[16/9] bg-muted rounded-lg border border-border overflow-hidden flex items-center justify-center text-muted-foreground">
                        <div className="text-center">
                          <Gauge className="w-16 h-16 mx-auto mb-2 opacity-30" />
                          <p className="text-sm opacity-50">{vehicle.name}</p>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <MediaCarousel
                      items={media}
                      alt={vehicle.name}
                      aspect="aspect-[16/9]"
                      autoPlay={false}
                      fit="contain"
                      showThumbnails
                    />
                  );
                })()}
              </div>

              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {vehicle.badges.map(b => (
                      <span key={b} className="px-2 py-0.5 text-[10px] font-heading font-semibold uppercase tracking-wider bg-accent text-accent-foreground rounded">
                        {b}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{vehicle.name}</h1>
                  <p className="text-sm text-muted-foreground">{vehicle.registration}</p>
                </div>
                <div className="text-right space-y-2">
                  <p className="text-3xl font-heading font-bold text-primary">£{vehicle.price.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Guide price · confirm with us</p>
                </div>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {details.map(d => (
                  <div key={d.label} className="gradient-card rounded-lg border border-border p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <d.icon className="w-4 h-4 text-primary" />
                      <span className="text-xs text-muted-foreground">{d.label}</span>
                    </div>
                    <p className="text-sm font-heading font-semibold text-foreground">{d.value}</p>
                  </div>
                ))}
                {(
                  <div className="gradient-card rounded-lg border border-border p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-accent" />
                      <span className="text-xs text-muted-foreground">{mot.label}</span>
                    </div>
                    <p className="text-sm font-heading font-semibold text-foreground">{vehicle.motExpiry ?? 'Not confirmed'}</p>
                    <p className="mt-1 text-xs text-muted-foreground">DVSA checked {mot.checked}</p>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="text-lg font-heading font-bold text-foreground mb-3">About this vehicle</h2>
                <p className="text-sm p-3 rounded-xl border border-border bg-card mb-3">Mileage shown is a recorded reading, not a confirmed current odometer. An MOT is not a guarantee of present roadworthiness. Confirm current condition, MOT, mileage and availability before travelling. <a className="text-accent underline" href="https://www.gov.uk/check-mot-history" target="_blank" rel="noopener noreferrer">Check official MOT history</a>.</p>
                <p className="text-secondary-foreground leading-relaxed">{vehicle.description}</p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="gradient-card rounded-lg border border-border p-5 space-y-3 lg:sticky lg:top-24">
              <a
                href={whatsappLink(vehicle)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 text-white font-heading font-semibold rounded-md hover:bg-green-700 transition-all"
              >
                <MessageCircle className="w-4 h-4" /> Enquire via WhatsApp
              </a>
              <a
                href="tel:+447436624578"
                className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground font-heading font-semibold rounded-md hover:glow-red transition-all"
              >
                <Phone className="w-4 h-4" /> Call Dealer
              </a>
              <Link
                to={enquiryPath(vehicle)}
                className="flex items-center justify-center gap-2 w-full py-3 border border-border text-secondary-foreground font-heading font-semibold rounded-md hover:border-primary hover:text-primary transition-all"
              >
                Request viewing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
