export const COMPANY = {
  name: "Northline Connect",
  phone: "XXX-XXX-XXXX",
  email: "your-email@example.com",
  address: "[Add business address]",
  serviceArea: "[Add your service area]",
  whatsappNumber: "",
};

export const NAVIGATION = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Internet", to: "/internet" },
  { label: "Cable TV", to: "/cable-tv" },
  { label: "Contact", to: "/contact" },
] as const;

export function getWhatsAppHref(message: string) {
  const digits = COMPANY.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}