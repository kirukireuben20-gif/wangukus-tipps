// CONFIGURATION FILE - SAMPLE PRICES & LINKS
// Update these values to reflect current Kenyan market rates and supplier URLs.
// Uses Vite environment variables (import.meta.env.VITE_*)

export const CONFIG = {
  brandName: import.meta.env.VITE_APP_NAME || "Wanguku's Tipps",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "[WHATSAPP_NUMBER]", // Format: 2547XXXXXXXX

  // Default Sample Market Prices in Kenyan Shillings (KES)
  prices: {
    chick: {
      broiler: parseInt(import.meta.env.VITE_PRICE_CHICK_BROILER) || 100,
      layer: parseInt(import.meta.env.VITE_PRICE_CHICK_LAYER) || 130,
      kenbro: parseInt(import.meta.env.VITE_PRICE_CHICK_KENBRO) || 110,
      sasso: parseInt(import.meta.env.VITE_PRICE_CHICK_SSO) || 115,
      kienyeji: parseInt(import.meta.env.VITE_PRICE_CHICK_KIENYEJI) || 90
    },
    feedBag50kg: {
      chickMash: parseInt(import.meta.env.VITE_PRICE_FEED_CHICK_MASH) || 3200,
      growersMash: parseInt(import.meta.env.VITE_PRICE_FEED_GROWERS_MASH) || 2800,
      layersMash: parseInt(import.meta.env.VITE_PRICE_FEED_LAYERS_MASH) || 3100,
      finisher: parseInt(import.meta.env.VITE_PRICE_FEED_FINISHER) || 3300
    },
    vaccinePer1000Doses: parseInt(import.meta.env.VITE_PRICE_VACCINE_PER_1000) || 1200,
    woodShavingsPerBag: parseInt(import.meta.env.VITE_PRICE_SHAVINGS) || 250,
    charcoalPerBag: parseInt(import.meta.env.VITE_PRICE_CHARCOAL) || 2200,
    eggTraySellingPrice: parseInt(import.meta.env.VITE_PRICE_EGG_TRAY) || 450,
    matureBirdSellingPrice: {
      broiler: parseInt(import.meta.env.VITE_PRICE_BIRD_BROILER) || 550,
      kenbro: parseInt(import.meta.env.VITE_PRICE_BIRD_KENBRO) || 850,
      sasso: parseInt(import.meta.env.VITE_PRICE_BIRD_SSO) || 900,
      kienyeji: parseInt(import.meta.env.VITE_PRICE_BIRD_KIENYEJI) || 1100,
      spentLayer: parseInt(import.meta.env.VITE_PRICE_BIRD_SPENT_LAYER) || 450
    }
  },

  // Supplier Referral Links
  suppliers: {
    chicks: import.meta.env.VITE_SUPPLIER_LINK_CHICKS || "[SUPPLIER_LINK_CHICKS]",
    feeds: import.meta.env.VITE_SUPPLIER_LINK_FEEDS || "[SUPPLIER_LINK_FEEDS]",
    vaccines: import.meta.env.VITE_SUPPLIER_LINK_VACCINES || "[SUPPLIER_LINK_VACCINES]",
    equipment: import.meta.env.VITE_SUPPLIER_LINK_EQUIPMENT || "[SUPPLIER_LINK_EQUIPMENT]"
  }
};