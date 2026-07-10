import { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

type Sponsor = { name: string; image: string; href: string };

const sponsors: Sponsor[] = [
  { name: "FIRST", image: "https://upload.wikimedia.org/wikipedia/en/a/a2/FIRST_Logo.svg", href: "https://www.firstinspires.org/" },
  { name: "Fabworks", image: "/imgs/sponsors/fabworks.avif", href: "https://www.fabworks.com/" },
  { name: "BAE Systems", image: "/imgs/sponsors/BAE.svg", href: "https://www.baesystems.com/" },
  { name: "PTC", image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/PTC_logo.svg", href: "https://www.ptc.com/" },
  { name: "REV Robotics", image: "https://image4.owler.com/logo/rev-robotics_owler_20160301_213233_original.png", href: "https://www.revrobotics.com/" },
];

const SponsorCard = (props: Sponsor) => (
  <a class="sponsor-card" href={props.href} target="_blank" rel="noopener noreferrer">
    <img src={props.image} alt={props.name} />
    <span>{props.name}</span>
  </a>
);

const Sponsors: Component = () => {
  return (
    <>
      <Nav />
      <main>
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
              {sponsors.map((s) => (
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
