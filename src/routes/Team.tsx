import { Component, createSignal } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

import { cheveron_down } from "../icons";

import aanya from "/imgs/officers/aanya.png";
import arhaan2025 from "/imgs/officers/arhaan-2025.webp";
import archit2025 from "/imgs/officers/archit-2025.webp";
import arnav from "/imgs/officers/arnav.png";
import dalia from "/imgs/officers/dalia.png";
import evan from "/imgs/officers/evan.png";
import iris2025 from "/imgs/officers/iris-2025.webp";
import ishaan from "/imgs/officers/ishaan.png";
import jining2025 from "/imgs/officers/jining-2025.webp";
import misha from "/imgs/officers/misha.png";
import aubrey2025 from "/imgs/officers/nerd-2025.webp";
import nishka from "/imgs/officers/nishka.png";
import rayan2025 from "/imgs/officers/rayan-2025.webp";
import reesha from "/imgs/officers/reesha.png";
import reett from "/imgs/officers/reett.png";
import rithwik from "/imgs/officers/rithwik.png";
import saanvi from "/imgs/officers/saanvi.png";
import shrika2025 from "/imgs/officers/shrika-2025.webp";
import shubh from "/imgs/officers/shubh.png";
import varun from "/imgs/officers/varun.png";
import varun2025 from "/imgs/officers/varun-2025.webp";

import manisha from "/imgs/booster/manisha.webp";
import meha from "/imgs/booster/meha.webp";
import sheri from "/imgs/booster/sheri.webp";
import shilpa from "/imgs/booster/shilpa.webp";
import sridevi from "/imgs/booster/sridevi.webp";

type TeamCard = {
  titleLines: string[];
  nameLines: string[];
  image?: string;
};

type OfficerYear = "2026-2027" | "2025-2026";

type OfficerCardsByGroup = {
  executive: TeamCard[];
  frc: TeamCard[];
  ftc: TeamCard[];
};

const lineText = (lines: string[]) => lines.join(" ");

const personGridClass = (cardCount: number) => {
  const columnCount = cardCount > 5 ? 4 : Math.max(cardCount, 1);
  return `person-grid person-grid-${columnCount}`;
};

const Card = (props: TeamCard) => {
  const name = lineText(props.nameLines);

  return (
    <article class={props.image ? "person-card" : "person-card text-only-person-card"}>
      {props.image ? (
        <img class="person-photo" src={props.image} alt={`${name} portrait`} />
      ) : (
        <div class="person-photo person-photo-placeholder" aria-hidden="true">
          {props.nameLines.map((line) => line.charAt(0)).join("")}
        </div>
      )}
      <div class="person-info">
        <p class="person-title">{lineText(props.titleLines)}</p>
        <h3>{name}</h3>
      </div>
    </article>
  );
};

const officerYears: OfficerYear[] = ["2026-2027", "2025-2026"];

const officerCardsByYear: Record<OfficerYear, OfficerCardsByGroup> = {
  "2026-2027": {
    executive: [
      { titleLines: ["President"], nameLines: ["Varun", "Sanghavi"], image: varun },
      { titleLines: ["Director of Information"], nameLines: ["Mikhail", "Gundogdu"], image: misha },
      { titleLines: ["Director of Outreach"], nameLines: ["Reett", "Aulakh"], image: reett },
      { titleLines: ["Director of Finance"], nameLines: ["Ishaan", "Desai"], image: ishaan },
    ],
    frc: [
      { titleLines: ["FRC Technical", "Director"], nameLines: ["Rithwik", "Nair"], image: rithwik },
      { titleLines: ["FRC Software", "Director"], nameLines: ["Shubhankar", "Deshpande"], image: shubh },
      { titleLines: ["FRC Competition", "Director"], nameLines: ["Nishka", "Gupta"], image: nishka },
      { titleLines: ["FRC Awards", "Director"], nameLines: ["Reesha", "Malpani"], image: reesha },
      { titleLines: ["FRC Marketing", "Director"], nameLines: ["Aanya", "Pathak"], image: aanya },
    ],
    ftc: [
      { titleLines: ["FTC Director /", "18886 Atlatl Captain"], nameLines: ["Dalia", "Ahmed"], image: dalia },
      { titleLines: ["FTC Awards", "Director"], nameLines: ["Evan", "Martinez"], image: evan },
      { titleLines: ["20240 Slingshot", "Captain"], nameLines: ["Saanvi", "Bhosekar"], image: saanvi },
      { titleLines: ["17113 Hunga Munga", "Captain"], nameLines: ["Arnav", "Saraf"], image: arnav },
    ],
  },
  "2025-2026": {
    executive: [
      { titleLines: ["President"], nameLines: ["Iris", "Chen"], image: iris2025 },
      { titleLines: ["FRC Director"], nameLines: ["Archit", "Garg"], image: archit2025 },
      { titleLines: ["FTC Director"], nameLines: ["Aubrey", "Tipps"], image: aubrey2025 },
      { titleLines: ["Event Director"], nameLines: ["Varun", "Sanghavi"], image: varun2025 },
      { titleLines: ["Director of Information"], nameLines: ["Jining", "Liu"], image: jining2025 },
      { titleLines: ["Director of Outreach"], nameLines: ["Rayan", "Dange"], image: rayan2025 },
    ],
    frc: [
      { titleLines: ["FRC Assistant", "Director"], nameLines: ["Shrika", "Prakash"], image: shrika2025 },
      { titleLines: ["Director of Finance"], nameLines: ["Arhaan", "Jafri"], image: arhaan2025 },
    ],
    ftc: [],
  },
};

const boosterCards: TeamCard[] = [
  { titleLines: ["President"], nameLines: ["Manisha", "Gupta"], image: manisha },
  { titleLines: ["Vice President"], nameLines: ["Sridevi", "Thambi"], image: sridevi },
  { titleLines: ["Treasurer"], nameLines: ["Shilpa", "Malpani"], image: shilpa },
  { titleLines: ["Secretary"], nameLines: ["Meha", "Parikh"], image: meha },
  { titleLines: ["FTC Coordinator"], nameLines: ["Sheri", "Sundstrom"], image: sheri },
];

const mentorsCards: TeamCard[] = [
  { titleLines: ["Head Coach /", "Program Lead"], nameLines: ["Sarah", "Carvajal"] },
  { titleLines: ["Lead Mentor /", "GEMS League Commissioner"], nameLines: ["Joshua", "Eversmann"] },
  { titleLines: ["Hardware / Software", "Mentor"], nameLines: ["Himanshu", "Save"] },
  { titleLines: ["FTC", "Coach"], nameLines: ["Krystal", "Nguyen"] },
  { titleLines: ["Impact", "Mentor"], nameLines: ["Rebecca", "Phillips"] },
];

const Team: Component = () => {
  const [selectedOfficerYear, setSelectedOfficerYear] = createSignal<OfficerYear>("2026-2027");
  const [showOfficerYears, setShowOfficerYears] = createSignal(false);

  const selectedOfficerCards = () => officerCardsByYear[selectedOfficerYear()];
  const selectedOfficerCardsFlat = () => [
    ...selectedOfficerCards().executive,
    ...selectedOfficerCards().frc,
    ...selectedOfficerCards().ftc,
  ];
  const showSplitOfficerSections = () => selectedOfficerYear() === "2026-2027";
  const visibleOfficerCards = () => showSplitOfficerSections() ? selectedOfficerCards().executive : selectedOfficerCardsFlat();

  return (
    <>
      <Nav />
      <main class="team-page">
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">People</p>
              <h1>Our Team</h1>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-inner">
            <div class="section-heading">
              <p class="eyebrow">Mentors</p>
              <h2>Mentors</h2>
            </div>
            <div class={personGridClass(mentorsCards.length)}>
              {mentorsCards.map((card) => (
                <Card {...card} />
              ))}
            </div>
          </div>
        </section>

        <section id="exec-officers" class="content-section">
          <div class="section-inner">
            <div class="section-heading officer-heading">
              <div>
                <p class="eyebrow">Officers</p>
                <h2>
                  {selectedOfficerYear()} {showSplitOfficerSections() ? "Executive Officers" : "Officers"}
                </h2>
              </div>
              <div class={showOfficerYears() ? "officer-year-dropdown open" : "officer-year-dropdown"}>
                <button
                  type="button"
                  class="officer-year-button"
                  aria-haspopup="menu"
                  aria-expanded={showOfficerYears()}
                  onclick={() => setShowOfficerYears(!showOfficerYears())}
                >
                  {selectedOfficerYear()} {cheveron_down()}
                </button>
                {showOfficerYears() && (
                  <div class="officer-year-menu" role="menu">
                    {officerYears.map((year) => (
                      <button
                        type="button"
                        class={selectedOfficerYear() === year ? "active" : ""}
                        role="menuitem"
                        onclick={() => {
                          setSelectedOfficerYear(year);
                          setShowOfficerYears(false);
                        }}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div class={personGridClass(visibleOfficerCards().length)}>
              {visibleOfficerCards().map((card) => (
                <Card {...card} />
              ))}
            </div>
          </div>
        </section>

        {showSplitOfficerSections() && (
          <>
            <section class="content-section">
              <div class="section-inner">
                <div class="section-heading">
                  <p class="eyebrow">FRC</p>
                  <h2>{selectedOfficerYear()} FRC Officers</h2>
                </div>
                <div class={personGridClass(selectedOfficerCards().frc.length)}>
                  {selectedOfficerCards().frc.map((card) => (
                    <Card {...card} />
                  ))}
                </div>
              </div>
            </section>

            <section class="content-section">
              <div class="section-inner">
                <div class="section-heading">
                  <p class="eyebrow">FTC</p>
                  <h2>{selectedOfficerYear()} FTC Officers</h2>
                </div>
                <div class={personGridClass(selectedOfficerCards().ftc.length)}>
                  {selectedOfficerCards().ftc.map((card) => (
                    <Card {...card} />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        <section class="content-section">
          <div class="section-inner">
            <div class="section-heading">
              <p class="eyebrow">Booster Club</p>
              <h2>2026 Booster Club</h2>
            </div>
            <div class={personGridClass(boosterCards.length)}>
              {boosterCards.map((card) => (
                <Card {...card} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Team;
