import { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { team } from "../team.config";

type Sponsor = { name: string; logo: string; url: string };

const SponsorCard = (props: Sponsor) => (
  <a class="sponsor-card" href={props.url} target="_blank" rel="noopener noreferrer">
    <img src={props.logo} alt={props.name} />
    <span>{props.name}</span>
  </a>
);

const Sponsors: Component = () => {
  return (
    <>
      <Nav />
      <main style={{ background: "var(--page)" }}>
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Partners</p>
              <h1>Sponsors</h1>
              <p class="lede">Our generous sponsors and partners.</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-inner">
            <div id="sponsors-grid" class="sponsor-grid">
              {team.sponsors.map((s) => (
                <SponsorCard {...s} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Sponsors;