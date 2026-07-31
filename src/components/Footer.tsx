import type { Component } from "solid-js";

import { insta, youtube, github } from "../icons";
import { team } from "../team.config";

const Footer: Component = () => {
  return (
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <a href="/" class="brand-link">
            <img src="/wwrobo.svg" alt={team.name} class="nav-logo" />
            <span>{team.name}</span>
          </a>
          <small>
            © {new Date().getFullYear()} {team.name}
          </small>
          <small class="txt-light">All rights reserved.</small>
        </div>

        <div class="footer-links" aria-label="Footer links">
          <a href="/robot">Robot</a>
          <a href="/our-team">Team</a>
          <a href="/awards">Awards</a>
          <a href="/sponsors">Sponsors</a>
          <a href="/calendar">Calendar</a>
        </div>

        <div class="social-row footer-social">
          {team.instagram_url && (
            <a href={team.instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              {insta()}
            </a>
          )}
          {team.youtube_url && (
            <a href={team.youtube_url} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              {youtube()}
            </a>
          )}
          {team.github_url && (
            <a href={team.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              {github()}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;