// Site genelindeki iletişim değerlerinin tek kaynağı.
export const siteConfig = {
  // Kısıt: adres iki parça durur, çalışma anında birleşir; toplayıcı botlar birleşik hâlini arar.
  contactEmail: { user: "support", domain: "neaweforge.com" },
} as const;
