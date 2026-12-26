import { useState } from "react";
import { ArrowUpRight, ZoomIn, ZoomOut } from "lucide-react";
import type { Filter } from "./work";

const parts = [
  {
    name: "Atom N6",
    key: "atom",
    copy: "Our 57 × 35 mm vision board pairs an STM32N657 with a Neural-ART accelerator. I laid out the eight-layer PCB in KiCad, including the camera interface and external memory.",
    link: "https://github.com/CoulombOS/Coulomb-Atom-N6",
    action: "Design files",
  },
  {
    name: "Ion S3",
    key: "ion",
    copy: "Ion S3 pairs an ESP32-S3 with a motion sensor and a 5 × 9 LED matrix. The idea is to recognize a gesture and show the result on the board, without a laptop attached.",
    link: "https://github.com/CoulombOS/Coulomb-Ion-S3",
    action: "Design files",
  },
  {
    name: "Studio",
    key: "studio",
    copy: "I built the browser tools for training and deploying models. You can label your photos, check predictions on unseen images and flash the model over USB. The board sends live results back to Studio.",
    link: "https://studio.coulomb.cc/",
    action: "Open Studio",
  },
];
const views = ["Perspective", "Front", "Back"];

export function Coulomb({ filter }: { filter: Filter }) {
  const [part, setPart] = useState(filter === "Software" ? 2 : 0);
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(false);
  const selected = parts[part];
  const board = selected.key !== "studio";
  const asset = board
    ? selected.key +
      ["-hero-sm.webp", "-front-800.webp", "-rear-800.webp"][view]
    : "studio-workbench.svg";
  return (
    <article id="coulomb">
      <div className="feature-intro">
        <h3>Coulomb</h3>
        <p>
          My team and I are prototyping two boards. Atom N6 runs vision models.
          Ion S3 picks up motion, sound and changes in light. We’re developing
          both alongside Coulomb Studio.
        </p>
      </div>
      <div className="part-switch" role="group" aria-label="Explore Coulomb">
        {parts.map((item, i) => (
          <button
            key={item.key}
            aria-pressed={i === part}
            onClick={() => {
              setPart(i);
              setView(0);
              setZoom(false);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="specimen">
        <button
          className="inspect"
          aria-label={zoom ? "Zoom out" : "Zoom in"}
          aria-pressed={zoom}
          onClick={(e) => {
            if (!zoom && e.detail) {
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--origin",
                `${(100 * (e.clientX - box.left)) / box.width}% ${(100 * (e.clientY - box.top)) / box.height}%`,
              );
            }
            setZoom(!zoom);
          }}
          onPointerMove={(e) => {
            if (!zoom || e.pointerType !== "mouse") return;
            const box = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--origin",
              `${(100 * (e.clientX - box.left)) / box.width}% ${(100 * (e.clientY - box.top)) / box.height}%`,
            );
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse")
              e.currentTarget.style.removeProperty("--origin");
          }}
        >
          <img
            key={asset}
            src={`./projects/${asset}`}
            alt={
              board
                ? `${selected.name}, ${views[view].toLowerCase()} view`
                : "Coulomb Studio workbench illustration"
            }
          />
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        {board && (
          <div className="view-switch" role="group" aria-label="Board view">
            {views.map((v, i) => (
              <button
                key={v}
                aria-pressed={i === view}
                onClick={() => {
                  setView(i);
                  setZoom(false);
                }}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="part-info" aria-live="polite">
        <p>{selected.copy}</p>
        <div className="external">
          <a href={selected.link}>
            {selected.action} <ArrowUpRight />
          </a>
          <a href="https://coulomb.cc/">
            coulomb.cc <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}
