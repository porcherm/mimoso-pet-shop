export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "racoes",
    name: "Alimentação",
    category: "Loja",
    description:
      "Consulte marcas, tamanhos e disponibilidade de produtos de alimentação.",
    icon: "Package",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "produtos",
    name: "Produtos para pets",
    category: "Loja",
    description: "Consulte a variedade de itens disponíveis para cães e gatos.",
    icon: "ShoppingBag",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "estetica",
    name: "Higiene e estética",
    category: "Estética",
    description: "Consulte cuidados disponíveis para seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
