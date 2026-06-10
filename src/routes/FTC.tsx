import { type Component } from "solid-js";

import slingshotLogo from "/imgs/ftc/slingshot.png";
import hungaLogo from "/imgs/ftc/hungamunga.png";
import atlatlLogo from "/imgs/ftc/atatl.png";
import ftcGroup1 from "/imgs/team_photos/ftc_Group.png";
import ftcGroup2 from "/imgs/team_photos/ftc_Group2.png";
import ftcGroup3 from "/imgs/team_photos/atlatl_team.jpg";
import ftcRobot1 from "/imgs/slingshot_robot.jpg";
import ftcRobot2 from "/imgs/hungamunga_robot.jpg";
import ftcRobot3 from "/imgs/atlatl_robot.jpg";
import Footer from "../components/Footer";
import Nav from "../components/Nav";

const carouselImages = [
  { src: ftcGroup1, alt: "FTC Slingshot team photo" },
  { src: ftcGroup2, alt: "FTC Hunga Munga team photo" },
  { src: ftcGroup3, alt: "FTC Atlatl team photo" },
  { src: ftcRobot1, alt: "FTC Slingshot robot photo" },
  { src: ftcRobot2, alt: "FTC Hunga Munga robot photo" },
  { src: ftcRobot3, alt: "FTC Atlatl robot photo" },
];

const FTC: Component = () => {
  const carouselLoop = [...carouselImages, ...carouselImages];

  return (
    <>
      <Nav />
      <main class="program-page ftc-page">
        <section class="program-hero">
          <div class="program-carousel" aria-hidden="true">
            <div class="program-carousel-track">
              {carouselLoop.map((image) => (
                <div class="program-carousel-slide">
                  <img src={image.src} alt={image.alt} />
                </div>
              ))}
            </div>
          </div>
          <div class="program-hero-content txt-center">
            <h1>FTC</h1>
            <h2>Westwood Robotics</h2>
            <p>
              <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" rel="noopener noreferrer" class="txt-ul">
                FIRST® Tech Challenge
              </a>
              , or FTC, is one of the programs we offer at Westwood Robotics. Our FTC program began
              in 2019, and currently fosters 4 different teams.
            </p>
          </div>
        </section>

        <section class="program-content">
          <div class="item-top-center txt-center">
            <h1>
              <span class="txt-i txt-acc">2026</span> Teams
            </h1>
          </div>
          <div id="ftc-team-grid" class="g-3 item-center txt-center">
            <div class="team">
              <img class="team-logo" src={slingshotLogo} alt="Slingshot logo" />
              <h2>Slingshot</h2>
              <p>20240</p>
            </div>
            <div class="team hunga-munga">
              <img class="team-logo" src={hungaLogo} alt="Hunga Munga logo" />
              <h2>Hunga Munga</h2>
              <p>17113</p>
            </div>
            <div class="team tomahawk">
              <img class="team-logo" src={atlatlLogo} alt="Atlatl logo" />
              <h2>Atlatl</h2>
              <p>18886</p>
            </div>
            <div class="team boomerang">
              <img
                class="team-logo"
                src="https://upload.wikimedia.org/wikipedia/en/a/a2/FIRST_Logo.svg"
                alt="Kunai placeholder"
              />
              <h2>Kunai</h2>
              <p>--</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FTC;
