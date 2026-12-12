/**
 * Company contact details supplied by the client on 11 December 2026 (screenshots of the
 * current site). They supersede the conflicting values in the 2025 documents (CG-10) for
 * review builds; publication still needs an approval in manifest.ts.
 */
export const company = {
  id: "company-details",
  legalName: "Giantfuse Capital Partners (Pty) Ltd",
  summary: "An alternative investment and asset management firm focused on diversification, value and risk control.",
  city: "Sandton, Johannesburg",
  address: ["155 West Street", "Sandton, Johannesburg, 2196", "South Africa"],
  phone: "+27 72 416 6083",
  email: "info@gcapitalpartners.co.za",
  hours: ["Monday – Friday", "08:30 – 17:00 SAST"],
  mapQuery: "155 West Street, Sandton, Johannesburg, South Africa",
  linkedin: "https://www.linkedin.com/company/giantfuse-capital-partners/",
  /** Supplied by the client. The tracking parameter is dropped; it identifies a share, not the profile. */
  instagram: "https://www.instagram.com/giantfusecapitalpartners/" as string | null,
};

/** WhatsApp chat link built from the client-confirmed phone number (digits only, international format). */
export const whatsappUrl = `https://wa.me/${company.phone.replace(/\D/g, "")}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.mapQuery)}`;
