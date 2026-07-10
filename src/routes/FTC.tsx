import { type Component } from "solid-js";

import atlatlLogo from "/imgs/ftc/atatl.png";
import hungaLogo from "/imgs/ftc/hungamunga.png";
import slingshotLogo from "/imgs/ftc/slingshot.png";
import ftcGroup1 from "/imgs/team_photos/ftc_Group.png";
import ftcGroup2 from "/imgs/team_photos/ftc_Group2.png";
import ftcCandid1 from "/imgs/team_photos/atlatl_team.jpg";
import ftcRobot1 from "/imgs/slingshot_robot.jpg";
import ftcRobot2 from "/imgs/hungamunga_robot.jpg";
import ftcRobot3 from "/imgs/atlatl_robot.jpg";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import ProgramCarousel from "../components/ProgramCarousel";

const carouselImages = [
  { src: ftcGroup1, alt: "FTC Slingshot team photo", label: "Slingshot team" },
  { src: ftcGroup2, alt: "FTC Hunga Munga team photo", label: "Hunga Munga team" },
  { src: ftcCandid1, alt: "FTC students working on a robot at competition", label: "Competition pit work" },
  { src: ftcRobot1, alt: "Slingshot FTC robot photo", label: "Slingshot robot" },
  { src: ftcRobot2, alt: "Hunga Munga FTC robot photo", label: "Hunga Munga robot" },
  { src: ftcRobot3, alt: "Atlatl FTC robot photo", label: "Atlatl robot" },
];

const teams = [
  { logo: slingshotLogo, alt: "Slingshot logo", name: "Slingshot", number: "20240" },
  { logo: hungaLogo, alt: "Hunga Munga logo", name: "Hunga Munga", number: "17113" },
  { logo: atlatlLogo, alt: "Atlatl logo", name: "Atlatl", number: "18886" },
  {
    logo: "https://upload.wikimedia.org/wikipedia/en/a/a2/FIRST_Logo.svg",
    alt: "Kunai placeholder",
    name: "Kunai",
    number: "35779",
  },
];

const FTC: Component = () => {
  return (
    <>
      <Nav />
      <main class="program-page ftc-page">
        <section class="page-hero program-detail-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">FIRST® Tech Challenge</p>
              <h1>FTC</h1>
              <h2>Westwood Robotics</h2>
              <p class="lede">
                <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" rel="noopener noreferrer" class="txt-ul">
                  FIRST® Tech Challenge
                </a>
                , or FTC, is one of the programs we offer at Westwood Robotics. Our FTC program began
                in 2019, and currently fosters 4 different teams.
              </p>
            </div>

            <div class="hero-media carousel-media">
              <ProgramCarousel images={carouselImages} />
            </div>
          </div>
        </section>

        <section class="content-section ftc-teams-section">
          <div class="section-inner">
            <div class="ftc-team-content">
              <div class="section-heading">
                <p class="eyebrow">2026</p>
                <h2>Teams</h2>
              </div>
              <div id="ftc-team-grid" class="team-grid">
                {teams.map((team) => (
                  <article class="team-card">
                    <img class="team-logo" src={team.logo} alt={team.alt} />
                    <h3>{team.name}</h3>
                    <p>{team.number}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FTC;
