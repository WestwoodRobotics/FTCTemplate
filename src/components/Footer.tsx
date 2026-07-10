import type { Component } from "solid-js";

import { instagram_url, youtube_url, github_url } from "../../config.json";
import { insta, youtube, github } from "../icons";

const Footer: Component = () => {
  return (
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <a href="/" class="brand-link">
            <img src="/wwrobo.svg" alt="Westwood Robotics" class="nav-logo" />
            <span>Westwood Robotics</span>
          </a>
          <small>© 2026 Westwood Robotics</small>
          <small class="txt-light">All rights reserved.</small>
        </div>

        <div class="footer-links" aria-label="Footer links">
          <a href="/ftc">FTC</a>
          <a href="/frc">FRC</a>
          <a href="/outreach">Outreach</a>
          <a href="/our-team">Our Team</a>
          <a href="/resources">Resources</a>
          <a href="/sponsors">Sponsors</a>
        </div>

        <div class="social-row footer-social">
          <a href={instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{insta()}</a>
          <a href={youtube_url} target="_blank" rel="noopener noreferrer" aria-label="YouTube">{youtube()}</a>
          <a href={github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">{github()}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
