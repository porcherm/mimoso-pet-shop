import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  OfferGrid,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero mimoso-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Seu pet shop de bairro" />
          <Photo />
        </div>
      </section>
      <section className="section wrap split-story">
        <div>
          <h2>Cuidados para todos os dias.</h2>
          <p>{business.intro}</p>
          <Link className="text-link" href="/sobre">
            Sobre a loja
          </Link>
        </div>
        <div className="info-stack">
          {business.features.map(([title, desc]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <OfferGrid title="Conheça as opções" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
