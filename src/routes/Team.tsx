import { Component, createSignal } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

import { cheveron_down } from "../icons";

import arnav from "/imgs/officers/arnav.png";
import dalia from "/imgs/officers/dalia.png";
import ishaan from "/imgs/officers/ishaan.png";
import misha from "/imgs/officers/misha.png";
import nishka from "/imgs/officers/nishka.png";
import reett from "/imgs/officers/reett.png";
import rithwik from "/imgs/officers/rithwik.png";
import shubh from "/imgs/officers/shubh.png";
import varun from "/imgs/officers/varun.png";
import aanya from "/imgs/officers/aanya.png";
import saanvi from "/imgs/officers/saanvi.png";
import reesha from "/imgs/officers/reesha.png";
import evan from "/imgs/officers/evan.png";
import archit2025 from "/imgs/officers/archit-2025.webp";
import arhaan2025 from "/imgs/officers/arhaan-2025.webp";
import iris2025 from "/imgs/officers/iris-2025.webp";
import jining2025 from "/imgs/officers/jining-2025.webp";
import aubrey2025 from "/imgs/officers/nerd-2025.webp";
import rayan2025 from "/imgs/officers/rayan-2025.webp";
import shrika2025 from "/imgs/officers/shrika-2025.webp";
import varun2025 from "/imgs/officers/varun-2025.webp";

import manisha from "/imgs/booster/manisha.webp";
import sheri from "/imgs/booster/sheri.webp";
import meha from "/imgs/booster/meha.webp";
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

const Card = (props: TeamCard) => (
  <div class="card fill officer-card">
    <span class="badge outline officer-title">
      {props.titleLines.map((line) => (
        <>
          {line}
          <br />
        </>
      ))}
    </span>
    {props.image ? <img class="circle officer-photo" src={props.image} /> : null}
    <h5 class="officer-name">
      {props.nameLines.map((line) => (
        <>
          {line}
          <br />
        </>
      ))}
    </h5>
  </div>
);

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
    ftc: [
    ],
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

  return (
    <>
      <Nav />
      <section>
        <div class="item-top-center flex justify-center align-center w-100">
          <h2>
            <span class="txt-i txt-acc">Mentors</span>
          </h2>
        </div>
        <div class="item-center flex col g-4">
          <div id="officers-grid">
            {mentorsCards.map((card) => (
              <Card {...card} />
            ))}
          </div>
        </div>
      </section>

      <section id="exec-officers">
        <div class="item-top-center flex col justify-center align-center w-100 g-3 officer-section-heading">
          <div class="officer-heading">
            <h2>
              {selectedOfficerYear()}{" "}
              <span class="txt-i txt-acc">
                {showSplitOfficerSections() ? "Executive Officers" : "Officers"}
              </span>
            </h2>
            <div class={showOfficerYears() ? "officer-year-dropdown open" : "officer-year-dropdown"}>
              <button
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
        </div>
        <div class="item-center flex col g-4">
          <div id="officers-grid">
            {(showSplitOfficerSections() ? selectedOfficerCards().executive : selectedOfficerCardsFlat()).map((card) => (
              <Card {...card} />
            ))}
          </div>
        </div>
      </section>

      {showSplitOfficerSections() && (
        <>
          <section>
            <div class="item-top-center flex justify-center align-center w-100 officer-section-heading">
              <h2>
                {selectedOfficerYear()} <span class="txt-i txt-acc">FRC Officers</span>
              </h2>
            </div>
            <div class="item-center flex col g-4">
              <div id="officers-grid">
                {selectedOfficerCards().frc.map((card) => (
                  <Card {...card} />
                ))}
              </div>
            </div>
          </section>

          <section>
            <div class="item-top-center flex justify-center align-center w-100 officer-section-heading">
              <h2>
                {selectedOfficerYear()} <span class="txt-i txt-acc">FTC Officers</span>
              </h2>
            </div>
            <div class="item-center flex col g-4">
              <div id="officers-grid">
                {selectedOfficerCards().ftc.map((card) => (
                  <Card {...card} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}
      <section class="py-3">
        <div class="item-top-center flex justify-center align-center w-100">
          <h2>
            2026 <span class="txt-i txt-acc">Booster Club</span>
          </h2>
        </div>
        <div class="item-center flex col g-4">
          <div id="officers-grid">
            {boosterCards.map((card) => (
              <Card {...card} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Team;
