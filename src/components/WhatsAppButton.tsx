import { MessageCircle } from 'lucide-react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { findVehicle, vehicleFromPath, whatsappLink } from '@/lib/vehicle-enquiry';

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const [query] = useSearchParams();
  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) return null;
  const vehicle = vehicleFromPath(pathname) ?? (pathname === '/contact' ? findVehicle(query.get('vehicle')) : undefined);
  return (
    <a href={whatsappLink(vehicle)} target="_blank" rel="noopener noreferrer" className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center justify-center w-14 h-14 bg-[#16803d] text-white rounded-full shadow-lg hover:bg-green-700 transition-colors" aria-label="Chat on WhatsApp">
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
