import React from "react";
import { MapPin, Phone, Mail, Navigation } from "lucide-react";

export default function OfficeMapLocationSection() {
  const addressQuery = encodeURIComponent(
    "A-92, Ved Vyas Puri -Phase 1, Pocket A, Sector 2, Ansal's Sushant City, Meerut, Uttar Pradesh 250002"
  );
  const mapEmbedUrl = `https://maps.google.com/maps?q=${addressQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`;

  return (
    <section className="w-full bg-white border-t border-slate-200/80 text-left">
      {/* 1. Full-Width Interactive Google Map Container */}
      <div className="w-full relative bg-slate-100 overflow-hidden">
        <div className="w-full h-[360px] sm:h-[440px] lg:h-[480px] relative">
          <iframe
            title="Abdiva Infotech Pvt Ltd Office Location Map"
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full filter saturate-105"
          />

          {/* Floating Google Maps 'Open in Maps' Badge Overlay */}
          <div className="absolute top-4 left-4 z-10 hidden sm:block">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800 text-xs font-bold shadow-lg hover:bg-slate-50 hover:text-[#0e6b38] transition-all cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#0e6b38]" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Three Contact Information Cards (Address, Phone, E-mail) Matching Reference */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Card 1: Address */}
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-indigo-50/80 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0 shadow-2xs">
              <MapPin className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                Address
              </h4>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed font-normal">
                A-92, Ved Vyas Puri -Phase 1, Pocket A, Sector 2, Ansal's Sushant City, Meerut, Uttar Pradesh 250002, India
              </p>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-indigo-50/80 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0 shadow-2xs">
              <Phone className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                Phone
              </h4>
              <div className="text-sm sm:text-lg text-slate-600 font-medium">
                <a
                  href="tel:+918439370893"
                  className="hover:text-[#0e6b38] transition-colors font-mono"
                >
                  +91 8439370893
                </a>
              </div>
            </div>
          </div>

          {/* Card 3: E-mail */}
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-indigo-50/80 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0 shadow-2xs">
              <Mail className="w-6 h-6 stroke-[2]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                E-mail
              </h4>
              <div className="text-sm sm:text-lg text-slate-600 space-y-1">
                <div>
                  <a
                    href="mailto:info@abdivainfotech.com"
                    className="hover:text-[#0e6b38] transition-colors font-mono font-medium"
                  >
                    info@abdivainfotech.com
                  </a>
                </div>
                <div className="text-lg text-slate-500">
                  
                  <a
                    href="mailto:Sales@abdivainfotech.com"
                    className="text-[#0e6b38] font-mono hover:underline"
                  >
                    Sales@abdivainfotech.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
