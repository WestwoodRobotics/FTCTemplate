import type { Component } from "solid-js";

import Footer from "../components/Footer";
import Nav from "../components/Nav";

const Outreach: Component = () => {
  return (
    <>
      <Nav />
      <main>
        <section class="page-hero compact-hero">
          <div class="section-inner">
            <div class="page-heading">
              <p class="eyebrow">Community</p>
              <h1>Outreach</h1>
              <p class="lede">Giving back to the community through robotics</p>
            </div>
          </div>
        </section>

        <section class="content-section">
          <div class="section-inner story-list">
            <article class="story-row">
              <figure>
                <img src="/imgs/raccoon-bot.jpg" alt="Raccoon Bot" />
              </figure>
              <div>
                <p class="eyebrow">FRC</p>
                <h2>Raccoon Bot (FRC)</h2>
                <p class="txt-light">
                  The Raccoon Bot is an FRC project hosted by Team 2583 - Orange
                  Dynamite that helps us give back to our community. The Raccoon
                  Bot is a trash can on wheels that can help litter collection in
                  our community, as the issues of plastic pollution and littering
                  has become more prominent. To create the Raccoon Bot in an
                  environmental friendly way, we used compressed cardboard and other
                  recycled parts from our previous FRC and FTC seasons.
                </p>
              </div>
            </article>

            <article class="story-row">
              <figure>
                <img src="/imgs/ProjectArtemis.jpeg" alt="Minibots Workshop" />
              </figure>
              <div>
                <p class="eyebrow">FRC</p>
                <h2>Minibots Workshop (FRC)</h2>
                <p class="txt-light">
                  Led by female Westwood Robotics students, attendees will be able
                  to build a car-like robot out of basic parts, wire together the
                  different components of the robot, and finally program the robot
                  to do various tasks. After the workshop participants will get to
                  take home the robot they build and do even more with it.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Outreach;
