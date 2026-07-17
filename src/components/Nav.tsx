import { createSignal, type Component } from "solid-js";

import { menu, cheveron_down, close } from "../icons";

const Nav: Component = () => {
  const [showModal, setShowModal] = createSignal(false);

  return (
    <nav class="site-nav">
      <div class="nav-inner">
        <a href="/" class="brand-link" aria-label="Westwood Robotics home">
          <img src="/wwrobo.svg" alt="Westwood Robotics" class="nav-logo" />
          <span>Westwood Robotics</span>
        </a>

        <div class="nav-links desktop-only">
          <a href="/">Home</a>
          <div class="dropdown">
            <button type="button">Programs {cheveron_down()}</button>
            <div class="gap"></div>
            <div class="items">
              <a href="/ftc">
                <span>FTC</span>
                <small>Decode</small>
              </a>
              <a href="/frc">
                <span>FRC</span>
                <small>Rebuilt</small>
              </a>
              <a href="/outreach">
                <span>Outreach</span>
              </a>
              <a href="/robocamp">
                <span>Robocamp</span>
              </a>
            </div>
          </div>
          <div class="dropdown">
            <button type="button">Resources {cheveron_down()}</button>
            <div class="gap"></div>
            <div class="items">
              <a href="/resources">
                <span>Resources</span>
              </a>
              <a href="/calendars/club">
                <span>Club Calendar</span>
              </a>
              <a href="/calendars/frc">
                <span>FRC Calendar</span>
              </a>
              <a href="/calendars/ftc">
                <span>FTC Calendar</span>
              </a>
              <a href="https://hours.westwoodrobots.org/" target="_blank" rel="noopener noreferrer">
                <span>Member Hours</span>
              </a>
              <a href="https://stream.westwoodrobots.org/" target="_blank" rel="noopener noreferrer">
                <span>FTC Archive</span>
              </a>
            </div>
          </div>
          <a href="/our-team">Our Team</a>
          <a href="/awards">Awards</a>
          <a href="/sponsors">Sponsors</a>
        </div>

        <button
          type="button"
          class="icon-button mobile-menu-button"
          aria-label="Open navigation menu"
          onclick={() => setShowModal(true)}
        >
          {menu()}
        </button>
      </div>

      {showModal() && (
        <div class="nav-modal" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div class="nav-modal-panel">
            <div class="nav-modal-header">
              <a href="/" class="brand-link" onclick={() => setShowModal(false)}>
                <img src="/wwrobo.svg" alt="Westwood Robotics" class="nav-logo" />
                <span>Westwood Robotics</span>
              </a>
              <button
                type="button"
                class="icon-button"
                aria-label="Close navigation menu"
                onclick={() => setShowModal(false)}
              >
                {close()}
              </button>
            </div>

            <div class="mobile-nav-groups">
              <div>
                <p>Site</p>
                <a href="/" onclick={() => setShowModal(false)}>Home</a>
                <a href="/our-team" onclick={() => setShowModal(false)}>Our Team</a>
                <a href="/resources" onclick={() => setShowModal(false)}>Resources</a>
                <a href="/sponsors" onclick={() => setShowModal(false)}>Sponsors</a>
              </div>
              <div>
                <p>Programs</p>
                <a href="/ftc" onclick={() => setShowModal(false)}>FTC</a>
                <a href="/frc" onclick={() => setShowModal(false)}>FRC</a>
                <a href="/outreach" onclick={() => setShowModal(false)}>Outreach</a>
                <a href="/robocamp" onclick={() => setShowModal(false)}>Robocamp</a>
                <a href="/awards" onclick={() => setShowModal(false)}>Awards</a>
              </div>
              <div>
                <p>Resources</p>
                <a href="/calendars/club" onclick={() => setShowModal(false)}>Club Calendar</a>
                <a href="/calendars/frc" onclick={() => setShowModal(false)}>FRC Calendar</a>
                <a href="/calendars/ftc" onclick={() => setShowModal(false)}>FTC Calendar</a>
                <a href="https://hours.westwoodrobots.org/" target="_blank" rel="noopener noreferrer">Member Hours</a>
                <a href="https://stream.westwoodrobots.org/" target="_blank" rel="noopener noreferrer">FTC Archive</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;
