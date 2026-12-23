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
      <section className="section mimoso-moments">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Um mimo para cada momento</p>
            <h2>Cuidado gostoso de encaixar na rotina.</h2>
            <p>Consulte produtos e cuidados para deixar o dia do seu pet mais confortável.</p>
          </div>
          <div className="info-stack">
            <div><h3>Antes</h3><p>Encontre o que você precisa para se preparar.</p></div>
            <div><h3>Durante</h3><p>Converse com a loja sobre a melhor opção.</p></div>
            <div><h3>Depois</h3><p>Volte para casa com o cuidado combinado.</p></div>
          </div>
        </div>
      </section>
      <FAQ />
      <ContactPanel />
    </>
  );
}
