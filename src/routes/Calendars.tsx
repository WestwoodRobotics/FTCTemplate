import { type Component } from "solid-js";
import { useParams } from "@solidjs/router";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

import { club_calendar_url, frc_calendar_url, ftc_calendar_url } from "../../config.json";

const Calendars: Component = () => {
  const params = useParams();

  const calendarMap: Record<string, string> = {
    club: club_calendar_url,
    frc: frc_calendar_url,
    ftc: ftc_calendar_url,
  };

  const activeType = () => (params.type ?? "club").toLowerCase();
  const calendarSrc = () => calendarMap[activeType()] ?? club_calendar_url;

  return (
    <>
      <Nav />
      <main>
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Schedule</p>
              <h1>Calendars</h1>
            </div>
          </div>
        </section>

        <section class="content-section calendar-section">
          <div class="section-inner">
            <div class="calendar-tabs" aria-label="Calendar selection">
              <a class={activeType() === "club" ? "active" : ""} href="/calendars/club">Club Calendar</a>
              <a class={activeType() === "frc" ? "active" : ""} href="/calendars/frc">FRC Calendar</a>
              <a class={activeType() === "ftc" ? "active" : ""} href="/calendars/ftc">FTC Calendar</a>
            </div>
            <div class="calendar-frame">
              <iframe title={`${activeType().toUpperCase()} calendar`} src={calendarSrc()}></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Calendars;
