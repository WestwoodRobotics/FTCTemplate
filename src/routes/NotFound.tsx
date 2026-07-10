import { Component } from "solid-js";
import { useNavigate } from "@solidjs/router";

const NotFound: Component = () => {
  const navigate = useNavigate();

  return (
    <main class="not-found-page">
      <div class="not-found-panel">
        <p class="eyebrow">404</p>
        <h1>Page not found</h1>
        <button type="button" onclick={() => navigate("/")} class="button secondary">
          Take me home
        </button>
      </div>
    </main>
  );
};

export default NotFound;
