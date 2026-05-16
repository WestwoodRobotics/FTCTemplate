import { createEffect, type Component } from "solid-js";

import disarm2 from "/imgs/DISARM_ANGLED.png";

import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Cover from "../components/Cover";

import { typeWriter } from "../utils/typeWriter";
import { insta, youtube, github } from "../icons";
import { instagram_url, youtube_url, github_url, email } from "../../config.json";

const App: Component = () => {
  const wordList = ["Robots", "Memories", "Leaders"];
  const { word, typeWord, deleteWord, clearWord } = typeWriter(200, 150);

  createEffect(async () => {
    let i = 0;

    while (true) {
      await typeWord(wordList[i]);
      await deleteWord(wordList[i]);
      clearWord();
      i = i > 1 ? 0 : i + 1;
    }
  });
  return (
    <>
      <section id="hero">
        <Nav />
        <div class="flex align-center justify-center txt-center item-center">
          <div class="flex col align-center justify-center g-4 py-5">
            <div class="flex g-2">
              <a href={instagram_url} target="_blank">
                <span class="badge outline">{insta()}</span>
              </a>
              <a href={youtube_url} target="_blank">
                <span class="badge outline">{youtube()}</span>
              </a>
              <a href={github_url} target="_blank">
                <span class="badge outline">{github()}</span>
              </a>
            </div>
            <h1>
              Bringing <span class="txt-ul txt-i txt-acc">ideas</span> to{' '}
              <span class="txt-ul txt-i txt-acc">life</span> with robotics.
            </h1>
            <p class="txt-light">
              Inspiring new <span class="txt-default">generations of engineers since 2008</span>
              <br class="desktop-only"></br> @ Westwood Highschool, Austin, TX.
            </p>
          </div>
        </div>
      </section>
<section>
        <div class="item-top-center">
          <h1>
            Our <span class="txt-acc txt-i programs-acc">Programs</span>
          </h1>
        </div>
        <div class="item-center flex col g-4">
          <div class="flex justify-between wrap g-3">
            <a href="/FRC" class="p-4 r-2">
              <p class="txt-primary">{"->"}</p>
              <h2>FRC</h2>
              <small class="txt-light">FIRST® Robotics Competition</small>
            </a>
            <a href="/FTC" class="p-4 r-2">
              <p class="txt-primary">{"->"}</p>
              <h2>FTC</h2>
              <small class="txt-light">FIRST® Tech Challenge</small>
            </a>
            <a href="/Robocamp" class="p-4 r-2">
              <p class="txt-primary">{"->"}</p>
              <h2>Robocamp</h2>
              <small class="txt-light">Summer Robotics & STEM Camp</small>
            </a>
          </div>
        </div>
      </section>
      
      <section class="">
        <div class="item-center-left p-4">
          <hr></hr>
        </div>
        <div class="item-center-right p-4">
          <hr></hr>
        </div>
        <div class="flex col b-all p-4 r-2 g-4 item-center justify-center align-center txt-center">
          <h1>
            Contact <span class="txt-acc txt-i txt-ul">Us</span>
          </h1>
          <p class="txt-muted">
            Interested in joining Westwood Robotics or sponsoring our org?
            <br />
            Feel free to reach out to us at any of our socials!
          </p>
          <a class="button primary" href={`mailto:${email}`}>Get in Touch -{">"}</a>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default App;
