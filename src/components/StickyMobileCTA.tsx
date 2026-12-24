import { Phone, MessageCircle } from 'lucide-react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { findVehicle, vehicleFromPath, whatsappLink } from '@/lib/vehicle-enquiry';

export default function StickyMobileCTA() {
  const { pathname } = useLocation();
  const [query] = useSearchParams();
  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) return null;
  const vehicle = vehicleFromPath(pathname) ?? (pathname === '/contact' ? findVehicle(query.get('vehicle')) : undefined);
  return (
    <div className="mobile-conversion-bar lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 border-t border-border px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex gap-2 shadow-luxury" aria-label="Contact Blazin Bonnets">
      <a href="tel:+447436624578" className="flex-1 flex items-center justify-center gap-2 min-h-12 bg-primary text-primary-foreground font-heading font-semibold text-sm rounded-xl">
        <Phone className="w-4 h-4" aria-hidden="true" /> Call
      </a>
      <a href={whatsappLink(vehicle)} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 min-h-12 bg-[#16803d] text-white font-heading font-semibold text-sm rounded-xl">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}
