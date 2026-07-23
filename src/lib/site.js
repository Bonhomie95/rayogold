// Central site configuration + contact/enquiry link builders.
// All contact values come from NEXT_PUBLIC_* env vars so they can be edited
// without touching code.

export const site = {
  name: "Rayogold Accessories",
  shortName: "Rayogold",
  abbr: "RG",
  tagline: "Timeless gold, chosen for you.",
  description:
    "A curated boutique of fine gold accessories. Browse the collection, then message us to reserve your piece — prices are agreed personally, because gold moves daily.",
};

export const contact = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME || "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_USERNAME || "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_USERNAME || "",
  snapchat: process.env.NEXT_PUBLIC_SNAPCHAT_USERNAME || "",
};

const clean = (v) => (v || "").replace(/^@/, "").trim();

function defaultMessage(productName) {
  return productName
    ? `Hi Rayogold! I'm interested in "${productName}". Is it available?`
    : `Hi Rayogold! I'd love to know more about your gold accessories.`;
}

export function whatsappLink(productName) {
  if (!contact.whatsapp) return "";
  const num = contact.whatsapp.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(defaultMessage(productName))}`;
}

export function telegramLink(productName) {
  if (!contact.telegram) return "";
  const user = contact.telegram.replace(/^@/, "");
  return `https://t.me/${user}?text=${encodeURIComponent(defaultMessage(productName))}`;
}

export function emailLink(productName) {
  if (!contact.email) return "";
  const subject = productName
    ? `Enquiry — ${productName}`
    : `Enquiry — Rayogold Accessories`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(defaultMessage(productName))}`;
}

export function phoneLink() {
  if (!contact.phone) return "";
  return `tel:${contact.phone.replace(/[^\d+]/g, "")}`;
}

// Social profile links (no product message — they open the profile).
export const socialLink = {
  instagram: () =>
    contact.instagram ? `https://instagram.com/${clean(contact.instagram)}` : "",
  facebook: () =>
    contact.facebook ? `https://facebook.com/${clean(contact.facebook)}` : "",
  tiktok: () =>
    contact.tiktok ? `https://tiktok.com/@${clean(contact.tiktok)}` : "",
  snapchat: () =>
    contact.snapchat ? `https://snapchat.com/add/${clean(contact.snapchat)}` : "",
};

/** Direct enquiry channels (open pre-filled with the product name). */
export function enquiryChannels(productName) {
  return [
    { key: "whatsapp", href: whatsappLink(productName) },
    { key: "telegram", href: telegramLink(productName) },
    { key: "email", href: emailLink(productName) },
    { key: "phone", href: phoneLink() },
  ].filter((c) => c.href);
}

/** Social profile channels (open the profile). */
export function socialChannels() {
  return [
    { key: "instagram", href: socialLink.instagram() },
    { key: "facebook", href: socialLink.facebook() },
    { key: "tiktok", href: socialLink.tiktok() },
    { key: "snapchat", href: socialLink.snapchat() },
  ].filter((c) => c.href);
}

/** All contact channels for rendering (enquiry first, then socials). */
export function contactChannels(productName) {
  return [...enquiryChannels(productName), ...socialChannels()];
}
