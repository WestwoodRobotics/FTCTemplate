import { type Component } from "solid-js";
import { useParams } from "@solidjs/router";

import Nav from "../components/Nav";
import Footer from "../components/Footer";

import { club_calendar_url, frc_calendar_url, ftc_calendar_url } from "../../config.json";

const Calendars: Component = () => {
  const params = useParams();

  const calendarMap: Record<string, string> = {
    club: club_calendar_url,
    frc: frc_calendar_url,
    ftc: ftc_calendar_url,
  };

  const calendarSrc = () => {
    const type = (params.type ?? "club").toLowerCase();
    return calendarMap[type] ?? club_calendar_url;
  };

  return (
    <>
      <section id="hero" class="vw-100 vh-100">
        <Nav />
        <div class="flex col align-center justify-center txt-center item-center g-4">
          <iframe class="r-1" src={calendarSrc()}></iframe>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Calendars;
