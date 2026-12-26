import { useRef, useState } from "react";
import { ArrowUpRight, ChevronsLeftRight, Maximize2, X } from "lucide-react";
import { Coulomb } from "./Coulomb";
import { Dots } from "./Dots";
import { Filter, filters, github, projects } from "./work";

type Project = (typeof projects)[number];

function Gallery({ project }: { project: Exclude<Project, { glyph: "sun" }> }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [label, file, alt] = project.views[index];
  const src = "./projects/" + file;
  return (
    <div className="gallery">
      <button
        className="frame"
        aria-label={`Enlarge ${project.name} ${label}`}
        onClick={() => dialog.current?.showModal()}
      >
        <img
          key={src}
          className="artifact"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        <Maximize2 />
      </button>
      <div
        className="view-switch"
        role="group"
        aria-label={`${project.name} views`}
      >
        {project.views.map(([title], i) => (
          <button
            key={title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="dismiss"
          aria-label="Close image"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        <img src={src} alt={alt} loading="lazy" />
      </dialog>
    </div>
  );
}

// Each row of comparison.jpg contains four 420 × 280 panels. Align the
// input and LYT-Net panel in the same viewport without resampling the data.
function Comparison() {
  const [split, setSplit] = useState(43);
  const [scene, setScene] = useState(0);
  return (
    <div className="gallery compare">
      <div className="comparison" data-scene={scene}>
        <div className="result" />
        <div
          className="original"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        />
        <span className="before">Input</span>
        <span className="after">LYT-Net</span>
        <div className="divider" style={{ left: split + "%" }}>
          <ChevronsLeftRight size={20} />
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Compare the dark input with the enhanced photo"
          aria-valuetext={`${split}% original photo, ${100 - split}% LYT-Net`}
          onChange={(e) => setSplit(e.currentTarget.valueAsNumber)}
        />
      </div>
      <div className="view-switch" role="group" aria-label="Comparison photo">
        {["Pool", "Kitchen"].map((label, i) => (
          <button
            key={label}
            aria-pressed={i === scene}
            onClick={() => setScene(i)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Showcase({ project: p }: { project: Project }) {
  return (
    <article className="project" id={p.id}>
      <h3>
        <Dots name={p.glyph} />
        {p.name}
      </h3>
      <p>{p.description}</p>
      {p.glyph === "sun" ? <Comparison /> : <Gallery project={p} />}
      <p className="detail">{p.detail}</p>
      <div className="tools">
        {p.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="external">
        <a href={`${github}/${p.repo}`}>
          View on GitHub <ArrowUpRight />
        </a>
        {p.glyph === "sun" && (
          <a href={`${github}/${p.repo}/blob/main/Report.pdf`}>
            Read the report <ArrowUpRight />
          </a>
        )}
        {p.glyph === "pin" && (
          <a href={`${github}/${p.repo}/blob/main/assets/Demo.mp4`}>
            Watch the demo <ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const selection = projects.filter(
    (p) => filter === "All" || p.subjects.some((s) => s === filter),
  );
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <h2>
          <Dots name="marker" />
          Selected projects
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <Coulomb key={filter} filter={filter} />
      <div aria-live="polite">
        {selection.map((p) => (
          <Showcase key={p.name} project={p} />
        ))}
      </div>
      <div className="external all-work">
        <a href={`${github}?tab=repositories`}>
          All repositories <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
