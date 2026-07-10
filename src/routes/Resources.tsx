import type { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

import { ref } from "../icons";

const Resources: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Documents and links</p>
              <h1>Resources</h1>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-inner resource-grid">
            <article class="feature-card resource-card">
              <p class="eyebrow">Season</p>
              <h2>FRC: REBUILT™</h2>
              <p class="txt-light">
                In REBUILT™ presented by Haas, a new challenge releasing
                January 10, 2026, <i>FIRST</i>® Robotics Competition teams
                will use engineering skills and re-imagine the past.
              </p>
              <a href="https://www.firstinspires.org/robotics/frc/game-and-season" target="_blank" rel="noopener noreferrer" class="text-link">
                REBUILT™ Season Information {ref()}
              </a>
            </article>

            <article class="feature-card resource-card">
              <p class="eyebrow">Season</p>
              <h2>FTC: DECODE™</h2>
              <p class="txt-light">
                Starting September 6, 2025, <i>FIRST</i> Tech Challenge
                teams will investigate the power of the world's
                artifacts and unlock mysteries in a new challenge,
                DECODE™ presented by RTX.
              </p>
              <a href="https://www.firstinspires.org/robotics/ftc/game-and-season" target="_blank" rel="noopener noreferrer" class="text-link">
                DECODE™ Season Information {ref()}
              </a>
            </article>

            <article class="feature-card resource-card">
              <p class="eyebrow">Competition</p>
              <h2>Season Resources</h2>
              <div class="link-list">
                <a href="https://www.firstinspires.org/resource-library/frc/competition-manual-qa-system" target="_blank" rel="noopener noreferrer" class="text-link">FRC Resources {ref()}</a>
                <a href="https://www.firstinspires.org/resource-library/ftc/game-and-season-info" target="_blank" rel="noopener noreferrer" class="text-link">FTC Resources {ref()}</a>
              </div>
            </article>

            <article class="feature-card resource-card">
              <p class="eyebrow">Club</p>
              <h2>Club Resources</h2>
              <div class="link-list">
                <a href="https://hours.westwoodrobots.org" class="text-link">Member Hours {ref()}</a>
                <a href="https://hours.westwoodrobots.org/download" class="text-link">Member App {ref()}</a>
                <a href="https://stream.westwoodrobots.org/" target="_blank" rel="noopener noreferrer" class="text-link">FTC Archive {ref()}</a>
                <a href="https://docs.google.com/document/d/1IGRDd2RpdR-6tV3P0GpvYNiU6dOPqS1iNHSolf2WWAY/edit?usp=sharing" target="_blank" rel="noopener noreferrer" class="text-link">Club Handbook {ref()}</a>
                <a href="https://drive.google.com/drive/folders/1J_amZiwQxTVSo3g7J0m41J8czyn-gJdV?usp=sharing" target="_blank" rel="noopener noreferrer" class="text-link">Club Documents {ref()}</a>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Resources;
