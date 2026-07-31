import { type Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import ProgramCarousel from "../components/ProgramCarousel";
import { team } from "../team.config";

const Robot: Component = () => {
  return (
    <>
      <Nav />
      <main class="program-page" style={{ background: "var(--page)" }}>
        <section class="page-hero program-detail-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">
                FTC Team {team.number} — {team.season}
              </p>
              <h1 class="xl">{team.robot.name}</h1>
              <p class="lede">{team.robot.description}</p>
            </div>
            <div class="hero-media carousel-media">
              <ProgramCarousel images={team.robot.images} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Robot;