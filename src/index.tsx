import { render } from "solid-js/web";
import { Router, Route } from "@solidjs/router";

import "./styles/index.css";

import NotFound from "./routes/NotFound";
import Index from "./routes/Index";
import FRC from "./routes/FRC";
import FTC from "./routes/FTC";
import Robocamp from "./routes/Robocamp";
import Resources from "./routes/Resources";
import Calendars from "./routes/Calendars";
import Team from "./routes/Team";
import Outreach from "./routes/Outreach";
import Sponsors from "./routes/Sponsors";
import Awards from "./routes/Awards";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?"
  );
}

render(
  () => (
    <Router>
      <Route path="/" component={Index} />
      <Route path="/frc" component={FRC} />
      <Route path="/ftc" component={FTC} />
      <Route path="/robocamp" component={Robocamp} />
      <Route path="/outreach" component={Outreach} />
      <Route path="/our-team" component={Team} />
      <Route path="/sponsors" component={Sponsors} />
      <Route path="/awards" component={Awards} />
      <Route path="/resources" component={Resources} />
      <Route path="/calendar/:type" component={Calendars} />
      <Route path="/calendars/:type" component={Calendars} />
      <Route path="*paramName" component={NotFound} />
    </Router>
  ),
  root!
);