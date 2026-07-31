import { createSignal, type Component } from "solid-js";

import { menu, close } from "../icons";
import { team } from "../team.config";

const Nav: Component = () => {
  const [showModal, setShowModal] = createSignal(false);

  return (
    <nav class="site-nav">
      <div class="nav-inner">
        <a href="/" class="brand-link" aria-label={`${team.name} home`}>
          <img src="/wwrobo.svg" alt={team.name} class="nav-logo" />
          <span>
            {team.name} {team.number}
          </span>
        </a>

        <div class="nav-links desktop-only">
          <a href="/">Home</a>
          <a href="/robot">Robot</a>
          <a href="/our-team">Team</a>
          <a href="/awards">Awards</a>
          <a href="/sponsors">Sponsors</a>
          <a href="/calendar">Calendar</a>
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
                <img src="/wwrobo.svg" alt={team.name} class="nav-logo" />
                <span>
                  {team.name} {team.number}
                </span>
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
                <p>Navigation</p>
                <a href="/" onclick={() => setShowModal(false)}>
                  Home
                </a>
                <a href="/robot" onclick={() => setShowModal(false)}>
                  Robot
                </a>
                <a href="/our-team" onclick={() => setShowModal(false)}>
                  Team
                </a>
                <a href="/awards" onclick={() => setShowModal(false)}>
                  Awards
                </a>
                <a href="/sponsors" onclick={() => setShowModal(false)}>
                  Sponsors
                </a>
                <a href="/calendar" onclick={() => setShowModal(false)}>
                  Calendar
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;