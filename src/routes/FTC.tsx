import { type Component } from "solid-js";

import ftc from "/assets/ftc_2026.webp";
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

const FTC: Component = () => {
  return (
    <>
      <section id="hero">
        <Nav />
        <div class="flex col align-center justify-center txt-center item-center g-3 py-3">
          <div class="flex col align-center txt-center g-3" style={{ "max-width": "48rem" }}>
            <h1>FTC</h1>
            <p class="txt-light">
              <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" class="txt-ul">FIRST® Tech Challenge</a>, or FTC, is one of the
              programs we offer at Westwood Robotics. Our FTC program began in
              2019, and currently fosters 4 different teams.
            </p>
          </div>
          
        </div>
      </section>

      <section>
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
            <img class="team-logo" src="https://upload.wikimedia.org/wikipedia/en/a/a2/FIRST_Logo.svg" alt="Kunai placeholder" />
            <h2>Kunai</h2>
            <p>--</p>
          </div>
        </div>
      </section>
      <div style={{display: "flex","flex-wrap": "wrap",gap: "15px","justify-content": "center"}}>
          <img src={ftcGroup1} alt="FTC Slingshot Photo" style={{"max-width": "300px", width: "100%", height:"auto"}}class="rounded" />
          <img src={ftcGroup2} alt="FTC Hunga Munga Photo" style={{"max-width": "435px", width: "100%", height:"auto"}}class="rounded" />
          <img src={ftcGroup3} alt="FTC AtlAtl Photo" style={{"max-width": "300px", width: "100%", height:"auto"}}class="rounded" />
          <img src={ftcRobot1} alt="FTC Slingshot Robot Photo" style={{"max-width": "285px", width: "100%", height:"auto"}}class="rounded" />
          <img src={ftcRobot2} alt="FTC Hunga Munga RobotPhoto" style={{"max-width": "220px", width: "100%", height:"auto"}}class="rounded" />
          <img src={ftcRobot3} alt="FTC AtlAtl Robot Photo" style={{"max-width": "310px", width: "100%", height:"auto"}}class="rounded" />
        </div>
      <Footer />
    </>
  );
};

export default FTC;
