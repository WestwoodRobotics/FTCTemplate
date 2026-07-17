import type { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

type AwardEntry = {
  year: string;
  award: string;
  event: string;
  highlight?: boolean;
};

type AwardTeam = {
  program: "FRC" | "FTC";
  number: string;
  name: string;
  link: string;
  awards: AwardEntry[];
};

const teams: AwardTeam[] = [
  {
    program: "FRC",
    number: "2583",
    name: "Orange Dynamite",
    link: "https://frc-events.firstinspires.org/team/2583",
    awards: [
      { year: "2026", award: "District Event Winner", event: "FIT District McAllen Event", highlight: true },
      { year: "2026", award: "Innovation in Control Award", event: "FIT District McAllen Event" },
      { year: "2026", award: "District FIRST Impact Award", event: "FIT District Manor Event", highlight: true },
      { year: "2025", award: "District Engineering Inspiration Award", event: "FIT District Victoria Event", highlight: true },
      { year: "2025", award: "District Event Finalist", event: "FIT District Victoria Event" },
      { year: "2025", award: "Dean's List Semi-Finalist", event: "FIRST in Texas District Championship" },
      { year: "2025", award: "Team Sustainability Award", event: "FIT District Championship — Apollo Division" },
      { year: "2024", award: "District Engineering Inspiration Award", event: "FIT District Belton Event", highlight: true },
      { year: "2024", award: "Gracious Professionalism Award", event: "FIT District Dallas Event" },
      { year: "2023", award: "District FIRST Impact Award", event: "FIT District Houston Event", highlight: true },
      { year: "2023", award: "Team Spirit Award", event: "FIT District Belton Event" },
      { year: "2022", award: "District Chairman's Award", event: "FIT District Pasadena Event #2", highlight: true },
      { year: "2020", award: "Regional Chairman's Award", event: "FIRST in Texas District Championship", highlight: true },
      { year: "2020", award: "District Chairman's Award", event: "FIT District Fort Worth Event", highlight: true },
      { year: "2019", award: "Innovation in Control Award", event: "FIT District Austin Event" },
      { year: "2019", award: "Judges' Award", event: "FIT District Greenville Event" },
      { year: "2018", award: "Regional Engineering Inspiration Award", event: "El Paso Regional", highlight: true },
      { year: "2018", award: "FIRST Dean's List Finalist", event: "El Paso Regional" },
      { year: "2017", award: "FIRST Dean's List Finalist", event: "Lone Star Central Regional" },
      { year: "2016", award: "Entrepreneurship Award", event: "Alamo Regional" },
      { year: "2015", award: "FIRST Dean's List Finalist", event: "Alamo Regional" },
      { year: "2010", award: "FIRST Dean's List Finalist", event: "Lone Star Regional" },
    ],
  },
  {
    program: "FTC",
    number: "20240",
    name: "Slingshot",
    link: "https://ftc-events.firstinspires.org/team/20240",
    awards: [
      { year: "2025", award: "FIRST Leadership Award Winner", event: "FIRST Championship", highlight: true },
      { year: "2025", award: "Sustain Award 3rd Place", event: "FIRST Championship — Goodman Division", highlight: true },
      { year: "2025", award: "Think Award 2nd Place", event: "FiT-Central Texas Regional Championship" },
      { year: "2025", award: "Finalist Alliance — 1st Team Selected", event: "FiT-Central Texas Regional Championship — Aero Division", highlight: true },
      { year: "2025", award: "Inspire Award 2nd Place", event: "FiT-Central GEMS League Tournament" },
      { year: "2025", award: "Winning Alliance — Captain", event: "FiT-Central GEMS League Tournament" },
      { year: "2024", award: "Inspire Award", event: "FiT-Central GEMS League Tournament"},
      { year: "2024", award: "Winning Alliance — 1st Team Selected", event: "FiT-Central GEMS League Tournament" },
      { year: "2024", award: "Control Award 2nd Place", event: "FiT-Central Regional Championship" },
      { year: "2024", award: "Finalist Alliance — Captain", event: "FIRST in Texas UIL State Championship 6A" },
      { year: "2023", award: "Think Award 3rd Place", event: "FiT-Central Semi-Area Championship Austin" },
      { year: "2023", award: "Finalist Alliance — 2nd Team Selected", event: "FiT-Central GEMS League Tournament" },
      { year: "2021", award: "Motivate Award 2nd Place", event: "TX-Central Austin Metro League Tournament" },
    ],
  },
  {
    program: "FTC",
    number: "17113",
    name: "Hunga Munga",
    link: "https://ftc-events.firstinspires.org/team/17113",
    awards: [
      { year: "2025", award: "Finalist Alliance — Captain", event: "FiT-Central Texas Regional Championship" },
      { year: "2025", award: "Control Award 2nd Place", event: "FiT-Central GEMS League Tournament" },
      { year: "2024", award: "Design Award", event: "FiT-Central GEMS League Tournament" },
      { year: "2024", award: "Design Award 2nd Place", event: "FiT-Central Semi-Area Championship Austin" },
      { year: "2022", award: "Winning Alliance — 2nd Team Selected", event: "TX-Central Semi-Regional South" },
      { year: "2021", award: "Design Award 3rd Place", event: "TX-Central Austin Metro League Tournament" },
    ],
  },
  {
    program: "FTC",
    number: "18886",
    name: "Atlatl",
    link: "https://ftc-events.firstinspires.org/team/18886",
    awards: [
      { year: "2025", award: "Think Award 2nd Place", event: "FiT-Central GEMS League Tournament" },
      { year: "2024", award: "Think Award 2nd Place", event: "FiT-Central GEMS League Tournament" },
      { year: "2023", award: "Think Award 2nd Place", event: "FiT-Central GEMS League Tournament" },
      { year: "2022", award: "Motivate Award 2nd Place", event: "TX-Central GEMS League Tournament" },
    ],
  },
  {
    program: "FTC",
    number: "17315",
    name: "Tomahawk",
    link: "https://ftc-events.firstinspires.org/team/17315",
    awards: [
      { year: "2025", award: "Control Award", event: "FiT-Central GEMS League Tournament" },
      { year: "2025", award: "Reach Award 2nd Place", event: "FiT-Central Austin Semi-Regional" },
      { year: "2025", award: "Finalist Alliance — 1st Team Selected", event: "FiT-Central Austin Semi-Regional" },
      { year: "2024", award: "Winning Alliance — Captain", event: "FiT-Central Regional Championship — Jocelyn Burnell Division", highlight: true },
      { year: "2024", award: "Winning Alliance — 1st Team Selected", event: "FiT-Central Semi-Area Championship Austin" },
      { year: "2024", award: "Control Award", event: "FiT-Central GEMS League Tournament" },
      { year: "2023", award: "Division Winning Alliance — 2nd Team Selected", event: "FIRST Championship — Edison Division", highlight: true },
      { year: "2023", award: "Motivate Award 2nd Place", event: "FIRST Championship — Edison Division", highlight: true },
      { year: "2023", award: "Winning Alliance — 2nd Team Selected", event: "Texas FTC State Championship — Johnson Division", highlight: true },
      { year: "2023", award: "Finalist Alliance — 1st Team Selected", event: "Texas FTC UIL 6A State Championship" },
      { year: "2023", award: "Dean's List Semi-Finalist", event: "FiT-Central Area Championship" },
      { year: "2023", award: "Finalist Alliance — 1st Team Selected", event: "FiT-Central Area Championship — Edison Division" },
      { year: "2023", award: "Design Award", event: "FiT-Central GEMS League Tournament" },
      { year: "2023", award: "Winning Alliance — 1st Team Selected", event: "FiT-Central GEMS League Tournament" },
    ],
  },
  {
    program: "FTC",
    number: "35779",
    name: "Kunai",
    link: "https://ftc-events.firstinspires.org/team/35779",
    awards: [],
  },
];

const totalAwards = teams.reduce((sum, team) => sum + team.awards.length, 0);

const Awards: Component = () => {
  return (
    <>
      <Nav />
      <main class="program-page awards-page">
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Westwood Robotics</p>
              <h1>Awards</h1>
              <p class="lede">
                Our teams have earned {totalAwards} awards and honors across FRC and FTC competition,
                from league tournaments to the FIRST Championship. Records are available at{" "}
                <a href="https://frc-events.firstinspires.org/team/2583" target="_blank" rel="noopener noreferrer" class="txt-ul">
                  FRC Events
                </a>{" "}
                and{" "}
                <a href="https://ftc-events.firstinspires.org" target="_blank" rel="noopener noreferrer" class="txt-ul">
                  FTC Events
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section class="content-section awards-section">
          <div class="section-inner">
            <div class="awards-list">
              {teams.map((team) => (
                <article class="awards-team">
                  <header class="awards-team-header">
                    <div>
                      <p class="eyebrow">
                        {team.program} {team.number}
                      </p>
                      <h2>{team.name}</h2>
                    </div>
                    <a href={team.link} target="_blank" rel="noopener noreferrer" class="txt-ul awards-source-link">
                      {team.program === "FRC" ? "FRC Events" : "FTC Events"}
                    </a>
                  </header>

                  {team.awards.length > 0 ? (
                    <ul class="awards-rows">
                      {team.awards.map((entry) => (
                        <li classList={{ "awards-row": true, highlight: entry.highlight }}>
                          <span class="awards-year">{entry.year}</span>
                          <span class="awards-name">{entry.award}</span>
                          <span class="awards-event">{entry.event}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p class="awards-empty">
                      Rookie team competing in their first season. Awards will appear here as they're earned.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Awards;
