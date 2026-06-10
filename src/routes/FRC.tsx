import type { Component } from "solid-js";

import frc from "/imgs/team_photos/frc_Group2.png";
import robot from "/imgs/frc_Robot1.jpg";
import alliance from "/imgs/team_photos/frc_Alliance.png";
import Nav from "../components/Nav";

const carouselImages = [
  { src: frc, alt: "FRC team photo" },
  { src: robot, alt: "FRC robot photo" },
  { src: alliance, alt: "FRC alliance photo" },
];

const FRC: Component = () => {
  const carouselLoop = [...carouselImages, ...carouselImages];

  return (
    <>
      <Nav />
      <main class="program-page frc-page">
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
            <h1 class="xl">2583</h1>
            <h2>Orange Dynamite</h2>
            <p>
              Orange Dynamite is our FRC (
              <a href="https://www.firstinspires.org/robotics/frc" target="_blank" rel="noopener noreferrer" class="txt-ul">
                FIRST® Robotics Competition
              </a>
              ) team at Westwood Robotics. We've participated in FRC since 2008, and have gone from
              working in a cramped garage to having our own workshop and class in Westwood High School.
              In the offseason, we host local robotics tournaments and teach engineering and Lego
              Robotics around Round Rock ISD.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default FRC;
