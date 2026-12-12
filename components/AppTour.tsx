"use client";
import { useState } from "react";
import {
  Binoculars,
  BookOpen,
  Users,
  Signal,
  Wifi,
  BatteryFull,
  Search,
  Check,
  MapPin,
  ChevronRight,
  Trophy,
  Flame,
  Feather,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    name: "Spot",
    icon: Binoculars,
    title: "Identify a bird",
    text: "Take a photo, choose one from your library or record a song. Identify birds offline, or ask for a second opinion online.",
  },
  {
    name: "Field guide",
    icon: BookOpen,
    title: "Build your field guide",
    text: "Confirm a sighting to unlock its illustrated card. Watch your guide fill with colour as you find new species.",
  },
  {
    name: "Flock",
    icon: Users,
    title: "Bird with friends",
    text: "Compare finds, keep a spotting streak going and see who leads your flock this month.",
  },
];
const species = [
  "Blue Jay",
  "Northern Cardinal",
  "American Goldfinch",
  "Barn Owl",
  "Eastern Bluebird",
  "American Robin",
  "Cedar Waxwing",
  "Black-capped Chickadee",
];
const art = (name: string) => "/guide/" + name.toLowerCase().replaceAll(" ", "-") + ".png";
function Phone({
  start,
  active,
  onSwitch,
}: {
  start: number;
  active?: number;
  onSwitch?: (i: number) => void;
}) {
  const [current, setPage] = useState(start);
  const page = active ?? current;
  const [caught, setCaught] = useState(start !== 0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  function go(i: number) {
    setSelected("");
    setQuery("");
    setPage(i);
    onSwitch?.(i);
  }
  return (
    <div className="handset" aria-label="Interactive iPhone mockup">
      <div className="status">
        9:41
        <div />
        <span>
          <Signal />
          <Wifi />
          <BatteryFull />
        </span>
      </div>
      <div className="phone-body" key={page + selected}>
        {page === 0 && (
          <>
            <div className="viewfinder">
              <img src="/transition-photo.png" alt="Blue jay perched on a wire" />
              <span>
                <MapPin /> Victoria, BC
              </span>
            </div>
            <div className="match">
              <div className="confidence">
                <Check /> 97% match
              </div>
              <img src={art("Blue Jay")} alt="Illustrated Blue Jay" />
              <h3>Blue Jay</h3>
              <em>Cyanocitta cristata</em>
              <button
                onClick={() => {
                  setCaught(true);
                  go(1);
                }}
              >
                {caught ? "View in field guide" : "This is my bird"} <ArrowRight />
              </button>
            </div>
          </>
        )}
        {page === 1 &&
          (selected ? (
            <div className="detail">
              <button onClick={() => setSelected("")}>← Field guide</button>
              <img src={art(selected)} alt="" />
              <h3>{selected}</h3>
              <span>
                <Check /> Collected
              </span>
              <a href={"/print/" + selected.toLowerCase().replaceAll(" ", "-")}>
                View fine-art print <ArrowRight />
              </a>
            </div>
          ) : (
            <>
              <div className="phone-title">
                <div className="micro">Victoria, BC</div>
                <h3>Field guide</h3>
                <div className="progress-label">
                  <b>{caught ? 8 : 7} of 32</b> species spotted
                </div>
                <progress value={caught ? 8 : 7} max={32} aria-label="Species spotted" />
              </div>
              <label className="lookup">
                <Search />
                <input
                  aria-label="Search sample birds"
                  placeholder="Search your birds"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <div className="birds">
                {species
                  .slice(caught ? 0 : 1)
                  .filter((n) => n.toLowerCase().includes(query.trim().toLowerCase()))
                  .map((n) => (
                    <button key={n} onClick={() => setSelected(n)}>
                      <img src={art(n)} alt="" />
                      {n}
                    </button>
                  ))}
              </div>
            </>
          ))}
        {page === 2 && (
          <>
            <div className="phone-title">
              <div className="micro">Weekend Warblers</div>
              <h3>My flock</h3>
            </div>
            <div className="streak">
              <Flame />
              <div>
                <strong>7 day streak</strong>
                <br />
                You spotted a bird today!
              </div>
            </div>
            <h4>
              <Trophy /> This month
            </h4>
            {["Robin", "You", "Sam", "Jess"].map((n, i) => (
              <div className={"ranking " + (i === 1 ? "you" : "")} key={n}>
                {i + 1}
                <img alt="" src={art(species[i + 1])} />
                <b>{n}</b>
                <span>{[24, 19, 15, 10][i]} pts</span>
              </div>
            ))}
            <h4>
              <Feather /> Latest find
            </h4>
            <div className="finding">
              <img src={art("Barn Owl")} alt="" />
              <div>
                Sam spotted a<br />
                <strong>Barn Owl</strong>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="dock">
        {[1, 0, 2].map((i) => {
          const { name, icon: Icon } = steps[i];
          return (
            <button key={i} aria-pressed={page === i} onClick={() => go(i)}>
              <Icon />
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function Mockups() {
  return (
    <div className="mock-grid">
      {steps.map((s, i) => (
        <Phone key={s.name} start={i} />
      ))}
    </div>
  );
}
export default function AppTour() {
  const [step, setStep] = useState(0);
  return (
    <section id="features" className="tour wrap">
      <div>
        <div className="kicker">Inside the app</div>
        <h2>
          From sighting to <em>collection.</em>
        </h2>
        {steps.map(({ title, text, icon: Icon }, i) => (
          <button key={title} className="step" aria-pressed={step === i} onClick={() => setStep(i)}>
            <Icon />
            <span>
              <strong>{title}</strong>
              {step === i && <span>{text}</span>}
            </span>
            <ChevronRight />
          </button>
        ))}
      </div>
      <div className="preview">
        <Phone start={0} active={step} onSwitch={setStep} />
        <small>
          Sample sightings · <a href="/app-preview">Try all three screens →</a>
        </small>
      </div>
    </section>
  );
}
