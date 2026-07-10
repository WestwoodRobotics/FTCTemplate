import { type Component } from "solid-js";

import disarm from "/imgs/DISARM_ANGLED.png";
import Footer from "../components/Footer";
import Nav from "../components/Nav";

import { github, insta, youtube } from "../icons";
import { email, github_url, instagram_url, youtube_url } from "../../config.json";

const programs = [
  {
    href: "/frc",
    label: "FRC",
    title: "FIRST® Robotics Competition",
    image: "/imgs/team_photos/frc_Group2.png",
    alt: "FRC team photo",
  },
  {
    href: "/ftc",
    label: "FTC",
    title: "FIRST® Tech Challenge",
    image: "/imgs/team_photos/ftc_Group.png",
    alt: "FTC team photo",
  },
  {
    href: "/robocamp",
    label: "Robocamp",
    title: "Summer Robotics & STEM Camp",
    image: "/imgs/robocamp.webp",
    alt: "Robocamp students working on robotics",
  },
];

const App: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero home-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <div class="social-row" aria-label="Westwood Robotics social links">
                <a href={instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{insta()}</a>
                <a href={youtube_url} target="_blank" rel="noopener noreferrer" aria-label="YouTube">{youtube()}</a>
                <a href={github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">{github()}</a>
              </div>
              <p class="eyebrow">Westwood Robotics</p>
              <h1>
                Bringing <span>ideas</span> to <span>life</span> with robotics.
              </h1>
              <p class="lede">
                Inspiring new <strong>generations of engineers since 2008</strong> @ Westwood High School, Austin, TX.
              </p>
              <div class="hero-actions">
                <a class="button primary" href={`mailto:${email}`}>Get in Touch</a>
                <a class="button secondary" href="#programs">Explore Programs</a>
              </div>
            </div>

            <div class="hero-media robot-media">
              <img src={disarm} alt="Westwood Robotics robot" />
            </div>
          </div>
        </section>

        <section id="programs" class="content-section">
          <div class="section-inner">
            <div class="section-heading">
              <p class="eyebrow">Programs</p>
              <h2>Our Programs</h2>
            </div>

            <div class="program-card-grid">
              {programs.map((program) => (
                <a href={program.href} class="feature-card program-card">
                  <img src={program.image} alt={program.alt} />
                  <div>
                    <p class="eyebrow">{program.label}</p>
                    <h3>{program.title}</h3>
                  </div>
                </a>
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
                  Interested in joining Westwood Robotics or sponsoring our org? Feel free to reach out to us at any of our socials!
                </p>
              </div>
              <a class="button primary" href={`mailto:${email}`}>Get in Touch</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default App;
