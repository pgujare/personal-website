"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import styles from "./village.module.css";

const places = {
  mumbai: { name: "Mumbai", zone: "Asia/Kolkata", lat: 18.92, lon: 72.83, art: "Gateway of India by the harbor" },
  bangalore: { name: "Bangalore", zone: "Asia/Kolkata", lat: 12.98, lon: 77.59, art: "Vidhana Soudha and an auto rickshaw" },
  cupertino: { name: "Cupertino", zone: "America/Los_Angeles", lat: 37.33, lon: -122.01, art: "Apple Park and the Santa Cruz Mountains" },
  austin: { name: "Austin", zone: "America/Chicago", lat: 30.26, lon: -97.75, art: "Austin skyline over Congress Avenue Bridge" },
  "chapel-hill": { name: "Chapel Hill", zone: "America/New_York", lat: 35.91, lon: -79.05, art: "The Old Well at UNC" },
  atlanta: { name: "Atlanta", zone: "America/New_York", lat: 33.79, lon: -84.37, art: "Midtown Atlanta across the lake in Piedmont Park" },
  village: { name: "New York", zone: "America/New_York", lat: 40.735, lon: -74.004, art: "A West Village coffee shop and yellow cab" },
};
type CityId = keyof typeof places;
const order = Object.keys(places) as CityId[];
const fixedScene = "(min-width: 1100px) and (min-height: 380px)";
const CityContext = createContext<{ selected: CityId; select: (city: CityId) => void } | null>(null);

export function City({ id }: { id: CityId }) {
  const { selected, select } = useContext(CityContext)!;
  const hover = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(hover.current), []);
  return (
    <button className={styles.place} type="button" aria-pressed={selected === id}
      aria-controls="city-scene"
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && matchMedia(fixedScene).matches)
          hover.current = window.setTimeout(() => select(id), 110);
      }}
      onPointerLeave={() => clearTimeout(hover.current)}
      onClick={() => {
        select(id);
        if (!matchMedia(fixedScene).matches)
          document.getElementById("city-scene")?.scrollIntoView({ block: "nearest" });
      }}>
      {places[id].name}
    </button>
  );
}

// Approximate solar elevation using NOAA's fractional year.
// UTC keeps the lighting independent of the visitor's time zone and DST.
function lighting(date: Date, city: CityId) {
  const radians = Math.PI / 180;
  const latitude = places[city].lat * radians;
  const longitude = places[city].lon;
  const year = date.getUTCFullYear();
  const minutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const day = (date.getTime() - Date.UTC(year, 0, 1, 12)) / 86400000;
  const angle = 2 * Math.PI * day / 365.25;
  const { sin, cos, asin } = Math;
  const correction = 229.18 * (0.000075 + 0.001868 * cos(angle) - 0.032077 * sin(angle)
    - 0.014615 * cos(2 * angle) - 0.040849 * sin(2 * angle));
  const declination = 0.006918 - 0.399912 * cos(angle) + 0.070257 * sin(angle)
    - 0.006758 * cos(2 * angle) + 0.000907 * sin(2 * angle)
    - 0.002697 * cos(3 * angle) + 0.00148 * sin(3 * angle);
  const hour = (minutes + correction + 4 * longitude - 720) / 4 * radians;
  const elevation = asin(sin(latitude) * sin(declination)
    + cos(latitude) * cos(declination) * cos(hour)) / radians;

  if (elevation < -6) return { phase: "night", Icon: Moon };
  if (elevation < 8) return { phase: "gold", Icon: sin(hour) < 0 ? Sunrise : Sunset };
  return { phase: "day", Icon: Sun };
}

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [selected, select] = useState<CityId>("village");
  const [current, setCurrent] = useState<CityId>("village");
  const [previous, setPrevious] = useState<CityId | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      const date = new Date();
      setNow(date);
      timer = window.setTimeout(update, 60000 - date.getTime() % 60000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Keep both layers mounted for one wipe. Rapid inputs queue only the last city.
  useEffect(() => {
    if (!now || previous || selected === current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phase = lighting(now, selected).phase;
    const assets = selected === "village" && !reduced
      ? [`street-${phase}`, `cab-${phase}`] : [`${selected}-${phase}`];
    if (!reduced) assets.push("city-wipe");
    let cancelled = false;
    Promise.all(assets.map(asset => {
      const image = new Image();
      image.src = `/${asset}.png`;
      return image.decode();
    })).then(() => {
      if (cancelled) return;
      if (!reduced) setPrevious(current);
      setCurrent(selected);
    }).catch(() => { if (!cancelled) select(current); });
    return () => { cancelled = true; };
  }, [selected, current, previous, now]);

  const backwards = previous !== null && order.indexOf(current) < order.indexOf(previous);
  return (
    <CityContext.Provider value={{ selected, select }}>
      {children}
      {now && (
        <figure className={styles.village} id="city-scene">
          <div className={styles.stage} data-backwards={backwards}>
            {previous && <Scene key={previous} city={previous} now={now} state="leaving" />}
            <Scene key={current} city={current} now={now} state={previous ? "arriving" : "still"}
              onFinish={() => setPrevious(null)} />
          </div>
          <figcaption>
            <span className="sr-only" aria-live="polite">{places[current].name}</span>
            <Clock city={current} now={now} />
            <div className={styles.cities} role="radiogroup" aria-label="Places I’ve lived">
              {order.map((id, index) => (
                <label key={id} className={styles.choice}>
                  <input type="radio" name="city" value={id} checked={selected === id}
                    aria-label={places[id].name} onChange={() => select(id)} />
                  <span className={styles.sprite} aria-hidden="true"
                    style={{ backgroundPositionX: `${index * 100 / (order.length - 1)}%` }} />
                  <span className={styles.tooltip} aria-hidden="true">{places[id].name}</span>
                </label>
              ))}
            </div>
          </figcaption>
        </figure>
      )}
    </CityContext.Provider>
  );
}

function Clock({city, now}: {city: CityId; now: Date}) {
  const { Icon } = lighting(now, city);
  const time = now.toLocaleTimeString("en-US", {
    timeZone: places[city].zone, hour: "numeric", minute: "2-digit",
  });
  return (
    <span key={city} className={styles.clock}>
      <Icon size={13} aria-hidden="true" />
      <time dateTime={now.toISOString()}>{time}</time> in {places[city].name}
    </span>
  );
}

function Scene({city, now, state, onFinish}: {
  city: CityId; now: Date; state: "still" | "arriving" | "leaving"; onFinish?: () => void;
}) {
  const { phase } = lighting(now, city);
  return (
    <div className={styles.scene} data-phase={phase} data-city={city} data-state={state}
      style={city === "village" ? undefined : { backgroundImage: `url(/${city}-${phase}.png)` }}
      onAnimationEnd={e => { if (e.target === e.currentTarget) onFinish?.(); }}
      role="img" aria-hidden={state === "leaving"} aria-label={places[city].art}>
      {city === "village" ? <>
        <span className={styles.steam} />
        <span className={styles.road}><span className={styles.cab} /></span>
        <svg className={styles.details} viewBox="0 0 216 208" shapeRendering="crispEdges" aria-hidden="true">
          <g className={styles.window} transform="translate(119 86) skewY(-26.565)">
            <path fill="#ffdf92" d="M0 0h3v6H0zm4 0h3v6H4z" />
            <path fill="#ffad50" d="M0 7h3v6H0zm4 0h3v6H4z" />
          </g>
          <path className={styles.leaf} fill="#c3c562" d="M166 105h4v2h-2v1h-2z" />
          <path className={styles.leaf} fill="#dfa552" d="M186 114h3v3h-2v-1h-1z" />
          <path className={styles.leaf} fill="#a6b853" d="M180 100h4v2h-2v1h-2z" />
        </svg>
      </> : <LocalDetails city={city} />}
    </div>
  );
}

function LocalDetails({ city }: { city: CityId }) {
  return (
    <svg className={styles.details} viewBox="0 0 216 208" shapeRendering="crispEdges" aria-hidden="true">
      {(city === "austin" || city === "mumbai" || city === "atlanta") && (
        <g className={styles.water} fill="#ade3ec">
          <path d={city === "atlanta" ? "M81 154h9v1h-9zm21 7h8v1h-8zm26-11h13v1h-13z" :
            "M66 168h9v1h-9zm17 6h6v1h-6zm22 10h14v1h-14zm36-22h6v1h-6z"} />
        </g>
      )}
      {city === "bangalore" || city === "chapel-hill" ? (
        <g transform="translate(-8 -13)">
          <path className={styles.leaf} fill="#b3cd6b" d="M186 114h3v3h-2v-1h-1z" />
          <path className={styles.leaf} fill="#faac69" d="M180 100h4v2h-2v1h-2z" />
        </g>
      ) : (
        <g className={styles.flock} fill="none" stroke={city === "austin" ? "#0d101c" : "#efebe0"} strokeWidth="1.5">
          {[0, 1, 2].map(i => (
            <path key={i} className={styles.bird} d={`M${i*9} ${i===1?9:3}l4 3 4-3`} />
          ))}
        </g>
      )}
    </svg>
  );
}
