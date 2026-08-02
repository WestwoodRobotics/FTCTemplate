  import { type Component } from "solid-js";

  import Footer from "../components/Footer";
  import Nav from "../components/Nav";
  import { team } from "../team.config";

  const personGridClass = (cardCount: number) => {
    const columnCount = cardCount > 5 ? 4 : Math.max(cardCount, 1);
    return `person-grid person-grid-${columnCount}`;
  };

  type Member = { name: string; role: string; photo: string };

  const Card = (props: Member) => (
    <article class={props.photo ? "person-card" : "person-card text-only-person-card"}>
      {props.photo ? (
        <img class="person-photo" src={props.photo} alt={`${props.role} portrait`} />
      ) : (
        <div class="person-photo person-photo-placeholder" aria-hidden="true">
          {props.name.charAt(0)}
        </div>
      )}
      <div class="person-info">
        <p class="person-title">{props.role}</p>
        <h3>{props.name}</h3>
      </div>
    </article>
  );

  const Team: Component = () => {
    return (
      <>
        <Nav />
        <main class="team-page">
          <section class="page-hero compact-hero">
            <div class="section-inner">
              <div class="page-heading">
                <p class="eyebrow">People</p>
                <h1>Our Team</h1>
              </div>
            </div>
          </section>

          <section class="content-section">
            <div class="section-inner">
              <div class="section-heading">
                <p class="eyebrow">{team.season}</p>
                <h2>Team Members</h2>
              </div>
              <div class={personGridClass(team.members.length)}>
                {team.members.map((member) => (
                  <Card {...member} />
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  };

  export default Team;