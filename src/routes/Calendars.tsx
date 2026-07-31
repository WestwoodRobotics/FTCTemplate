import { type Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { team } from "../team.config";

const Calendars: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Schedule</p>
              <h1>Calendar</h1>
            </div>
          </div>
        </section>

        <section class="content-section calendar-section">
          <div class="section-inner">
            <div class="calendar-frame">
              <iframe title={`${team.name} calendar`} src={team.calendar_url}></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Calendars;