export interface Product {
  id: string;
  name: string;
  shortName: string;
  image: string;
}

export const ALL_PRODUCTS: Product[] = [
  { id: 'r360', name: 'R360', shortName: 'R360', image: '/productos-cpa/icono-360r.png'},
  { id: 'facr', name: 'FacReview', shortName: 'FacReview', image: '/productos-cpa/icono-facreview.png' },
  { id: 'nomr', name: 'NomReview', shortName: 'NomReview', image: '/productos-cpa/icono-nomreview.png' },
  { id: 'resp', name: 'Respond', shortName: 'Respond', image: '/productos-cpa/icono-respond.png' },
  { id: 'taxx', name: 'TAX', shortName: 'TAX', image: '/productos-cpa/icono-tax.png' },
  { id: 'supp', name: 'Supply', shortName: 'Supply', image: '/productos-cpa/icono-supply.png' },
  { id: 'bank', name: 'Bank', shortName: 'Bank', image: '/productos-cpa/icono-bank.png' },
  { id: 'invo', name: 'Invoice', shortName: 'Invoice', image: '/productos-cpa/icono-invoice.png' },
  { id: 'risk', name: 'Risk', shortName: 'Risk', image: '/productos-cpa/icono-risk.png' },
  { id: 'trav', name: 'Travel', shortName: 'Travel', image: '/productos-cpa/icono-travel.png' },
  { id: 'conv', name: 'Conversion', shortName: 'Conversion', image: '/productos-cpa/icono-convertion.png' },
  { id: 'capi', name: 'Capital', shortName: 'Capital', image: '/productos-cpa/icono-capital.png' },
  { id: 'inbo', name: 'Inbox', shortName: 'Inbox', image: '/productos-cpa/icono-inbox.png' },
  { id: 'cust', name: 'Customs & Trade', shortName: 'C&T', image: '/productos-cpa/icono-cyt.png' },
  { id: 'fina', name: 'Financials', shortName: 'Financials', image: '/productos-cpa/icono-financials.png' },
  { id: 'reps', name: 'REPSE', shortName: 'REPSE', image: '/productos-cpa/icono-repse.png' },
  { id: 'link', name: 'Link', shortName: 'Link', image: '/productos-cpa/icono-link.png' },
  { id: 'proc', name: 'Process', shortName: 'Process', image: '/productos-cpa/icono-process.png' },
  { id: 'acce', name: 'Access New', shortName: 'Access', image: '/productos-cpa/icono-access.png' }
];