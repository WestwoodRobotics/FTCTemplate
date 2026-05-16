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
  <a class="card fill officer-card" href={props.href} target="_blank" rel="noopener noreferrer">
    <img class="officer-photo" src={props.image} alt={props.name} />
  </a>
);

const Sponsors: Component = () => {
  return (
    <>
      <section id="hero">
        <Nav />
        <div class="flex align-center justify-center txt-center item-center">
          <div class="flex col txt-center g-2 py-3">
            <h1>Sponsors</h1>
            <p class="txt-light">Our generous sponsors and partners.</p>
          </div>
        </div>
      </section>
      <section>
        <div class="item-center flex col g-4">
          <div id="sponsors-grid">
            {sponsors.map((s) => (
              <SponsorCard {...s} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Sponsors;
