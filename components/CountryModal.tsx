"use client";

import { QRCodeSVG } from "qrcode.react";
import type { Country } from "@/lib/countries";

interface CountryModalProps {
  country: Country;
}

export default function CountryModal({ country }: CountryModalProps) {
  return (
    <div>
      <div className="text-center mb-4">
        <span className="text-4xl">{country.flag}</span>
        <h2 className="font-serif text-2xl text-wedding-charcoal mt-2">
          {country.name}
        </h2>
      </div>

      <p className="text-wedding-warm leading-relaxed mb-6">
        {country.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex flex-col items-center">
          <p className="text-sm font-medium text-wedding-charcoal mb-2">
            PayPal
          </p>
          <div className="rounded-lg border border-wedding-gold/30 p-2 bg-white">
            <QRCodeSVG value={country.paypalUrl} size={120} />
          </div>
          <a
            href={country.paypalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-xs text-wedding-gold hover:text-wedding-warm underline underline-offset-2 transition-colors"
          >
            Open PayPal
          </a>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-sm font-medium text-wedding-charcoal mb-2">
            iDEAL
          </p>
          <div className="rounded-lg border border-wedding-gold/30 p-2 bg-white">
            <QRCodeSVG value={country.idealUrl} size={120} />
          </div>
          <a
            href={country.idealUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-xs text-wedding-gold hover:text-wedding-warm underline underline-offset-2 transition-colors"
          >
            Open iDEAL
          </a>
        </div>
      </div>

      <p className="text-center text-sm text-wedding-warm/80 italic">
        {country.giftNote}
      </p>
    </div>
  );
}
