import type { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { team } from "../team.config";

const Awards: Component = () => {
  return (
    <>
      <Nav />
      <main class="program-page awards-page">
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">FTC {team.number}</p>
              <h1>Awards</h1>
              <p class="lede">
                Awards and honors earned in FIRST® Tech Challenge competition. Records available at{" "}
                <a
                  href={`https://ftc-events.firstinspires.org/team/${team.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="txt-ul"
                >
                  FTC Events
                </a>
                .(PLACEHOLDER: This is slingshots awards, find your team awards on the westwoodrobots.org repo and update them here)
              </p>
            </div>
          </div>
        </section>

        <section class="content-section awards-section">
          <div class="section-inner">
            <article class="awards-team">
              <header class="awards-team-header">
                <div>
                  <p class="eyebrow">FTC {team.number}</p>
                  <h2>{team.name}</h2>
                </div>
                <a
                  href={`https://ftc-events.firstinspires.org/team/${team.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="txt-ul awards-source-link"
                >
                  FTC Events
                </a>
              </header>

              {team.awards.length > 0 ? (
                <ul class="awards-rows">
                  {team.awards.map((entry) => (
                    <li classList={{ "awards-row": true, highlight: !!entry.highlight }}>
                      <span class="awards-year">{entry.year}</span>
                      <span class="awards-name">{entry.award}</span>
                      <span class="awards-event">{entry.event}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p class="awards-empty">No awards recorded yet.</p>
              )}
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Awards;