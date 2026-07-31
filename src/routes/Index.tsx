import { type Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { github, insta, youtube } from "../icons";
import { team } from "../team.config";

const App: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero home-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <div class="social-row" aria-label={`${team.name} social links`}>
                {team.instagram_url && (
                  <a href={team.instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    {insta()}
                  </a>
                )}
                {team.youtube_url && (
                  <a href={team.youtube_url} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    {youtube()}
                  </a>
                )}
                {team.github_url && (
                  <a href={team.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    {github()}
                  </a>
                )}
              </div>
              <p class="eyebrow">FTC Team {team.number}</p>
              <h1>{team.name}</h1>
              <p class="lede">{team.hero.lede}</p>
              <div class="hero-actions">
                <a class="button primary" href={`mailto:${team.email}`}>
                  Get in Touch
                </a>
                <a class="button secondary" href="/robot">
                  Our Robot
                </a>
              </div>
            </div>

            <div class="hero-media photo-media">
              <img src={team.hero.image} alt={`${team.name} team photo`} />
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-inner">
            <div class="section-heading">
              <p class="eyebrow">Outreach</p>
              <h2>Initiatives</h2>
            </div>
            <div class="program-card-grid">
              {team.initiatives.map((initiative) => (
                <div class="feature-card program-card">
                  {initiative.image
                    ? <img src={initiative.image} alt={initiative.title} />
                    : <div class="program-card-placeholder" aria-hidden="true" />
                  }
                  <div>
                    <h3>{initiative.title}</h3>
                    <p class="txt-light">{initiative.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section class="content-section contact-section">
          <div class="section-inner">
            <div class="contact-band">
              <div>
                <p class="eyebrow">Contact</p>
                <h2>Contact Us</h2>
                <p class="txt-light">
                  Interested in joining or sponsoring {team.name}? Reach out to us!
                </p>
              </div>
              <a class="button primary" href={`mailto:${team.email}`}>
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default App;