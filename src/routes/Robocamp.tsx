import type { Component } from "solid-js";

import robocamp from "/imgs/robocamp.webp";
import Footer from "../components/Footer";
import Nav from "../components/Nav";

const Robocamp: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero program-detail-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">Summer Robotics & STEM Camp</p>
              <h1>Robocamp 2026</h1>
              <p class="lede">Our fun robotics and STEM course.</p>
              <div class="status-panel">
                <p>Applications closed</p>
                <small>Applications will reopen in late Spring of 2026.</small>
              </div>
            </div>

            <div class="hero-media photo-media contain-media">
              <img src={robocamp} alt="Robocamp students working on robotics" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Robocamp;
