import type { Component } from "solid-js";

import alliance from "/imgs/team_photos/frc_Alliance.png";
import frc from "/imgs/team_photos/frc_Group2.png";
import robot from "/imgs/frc_Robot1.jpg";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import ProgramCarousel from "../components/ProgramCarousel";

const carouselImages = [
  { src: frc, alt: "FRC team photo", label: "Team 2583" },
  { src: robot, alt: "FRC robot photo", label: "Competition robot" },
  { src: alliance, alt: "FRC alliance photo", label: "Alliance photo" },
];

const FRC: Component = () => {
  return (
    <>
      <Nav />
      <main class="program-page frc-page">
        <section class="page-hero program-detail-hero">
          <div class="section-inner hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">FIRST® Robotics Competition</p>
              <h1 class="xl">2583</h1>
              <h2>Orange Dynamite</h2>
              <p class="lede">
                Orange Dynamite is our FRC (
                <a href="https://www.firstinspires.org/robotics/frc" target="_blank" rel="noopener noreferrer" class="txt-ul">
                  FIRST® Robotics Competition
                </a>
                ) team at Westwood Robotics. We've participated in FRC since 2008, and have gone from
                working in a cramped garage to having our own workshop and class in Westwood High School. 
                Through the years, we've been able to empower students through robotics while at the same time 
                planting deep roots through our community by creating sustainable intiatives like MiniBots, Robocamp,
                and RacconBot. Furthermore, we've mentored many students within the FIRST® community, 
                and have advocated $350 million in district bonds to support thousands of more students.
                During the offseason, we host local robotics tournaments and teach engineering and Lego
                Robotics around Round Rock ISD. Through our commitment to engineering excellence, 
                making an impact, and gracious professionalism, Orange Dynamite continues to be a leader 
                in the FIRST® community and a source of pride for Westwood High School.
              </p>
            </div>

            <div class="hero-media carousel-media">
              <ProgramCarousel images={carouselImages} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FRC;
