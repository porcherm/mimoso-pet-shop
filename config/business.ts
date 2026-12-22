/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Mimoso Pet Shop",
  brand: "Mimoso",
  label: "Pet shop de bairro",
  theme: "mimoso",
  headline: "Pequenos cuidados, grandes mimos.",
  subtitle:
    "Itens para o dia a dia e cuidados de estética para pets na Vila Cachoeirinha.",
  cta: "Ligar para consultar",
  listing: "Catálogo",
  route: "catalogo",
  phone: "(51) 3470-3252",
  number: "555134703252",
  whatsapp: false,
  address: "Rua Papa João XXIII, 500",
  district: "Vila Cachoeirinha",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Pet shop de bairro em Cachoeirinha indicado por diretórios comerciais. Consulte disponibilidade de produtos e cuidados de higiene.",
  photo: "Cão pequeno entre itens de pet shop em composição ilustrativa.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Alimentação", "Consulte marcas e embalagens."],
    ["Acessórios", "Fale com a loja sobre os itens desejados."],
    ["Estética", "Verifique os cuidados disponíveis."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "MP",
  phoneNumber: "555134703252",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
