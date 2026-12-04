// CONFIGURATION FILE - SAMPLE PRICES & LINKS
// Update these values to reflect current Kenyan market rates and supplier URLs.

export const CONFIG = {
  brandName: "Wanguku's Tipps",
  whatsappNumber: "[WHATSAPP_NUMBER]", // Format: 2547XXXXXXXX
  
  // Default Sample Market Prices in Kenyan Shillings (KES)
  prices: {
    chick: {
      broiler: 100,
      layer: 130,
      kenbro: 110,
      sasso: 115,
      kienyeji: 90
    },
    feedBag50kg: {
      chickMash: 3200,
      growersMash: 2800,
      layersMash: 3100,
      finisher: 3300
    },
    vaccinePer1000Doses: 1200,
    woodShavingsPerBag: 250,
    charcoalPerBag: 2200,
    eggTraySellingPrice: 450,
    matureBirdSellingPrice: {
      broiler: 550,
      kenbro: 850,
      sasso: 900,
      kienyeji: 1100,
      spentLayer: 450
    }
  },

  // Supplier Referral Links
  suppliers: {
    chicks: "[SUPPLIER_LINK_CHICKS]",
    feeds: "[SUPPLIER_LINK_FEEDS]",
    vaccines: "[SUPPLIER_LINK_VACCINES]",
    equipment: "[SUPPLIER_LINK_EQUIPMENT]"
  }
};