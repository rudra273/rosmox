import type { CSSProperties } from "react";
import { QA_STEPS } from "@/lib/hero";
import { DURATION, EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import styles from "./BreaksmithWorkflow.module.css";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

const nodes = [
  { x: 13, y: 30, label: "Projects.tsx" },
  { x: 38, y: 66, label: "ProjectForm" },
  { x: 60, y: 32, label: "POST /projects" },
  { x: 83, y: 64, label: "validName()" },
];

function CodeGraph() {
  return <div className={`relative h-full w-full ${styles.graph}`}>
    <svg className="absolute inset-0 size-full text-primary" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <g fill="none" stroke="currentColor">
        {nodes.slice(1).map((node, i) => {
          const from = nodes[i];
          const mid = (from.x + node.x) / 2;
          return <path key={node.label} className={styles.land} style={delay(i * DURATION.base)}
            d={`M${from.x} ${from.y} C${mid} ${from.y}, ${mid} ${node.y}, ${node.x} ${node.y}`}
            strokeWidth="2" vectorEffect="non-scaling-stroke" />;
        })}
        <path opacity=".3" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" d="M13 30 Q21 8 35 15 T60 32 M38 66 Q50 90 61 83 T83 64"/>
      </g>
    </svg>
    {nodes.map((node, i) => <div key={node.label} className="absolute" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className={styles.node} style={delay(i * DURATION.base)}><span /></div>
      </div>
      <span className={`absolute top-4 left-0 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-ink ${styles.land}`} style={delay(i * DURATION.base)}>{node.label}</span>
    </div>)}
  </div>;
}

const page = "relative w-full px-4 py-4 sm:px-6";
const file = "mb-5 font-mono text-sm font-semibold text-primary-ink";
const row = "flex items-center justify-between border-t border-ink/10 py-3 text-sm";

function ApiChecks() {
  return <div className={page}><p className={file}>POST /projects</p>
    {[['"Atlas"', "201 Created"], ['""', "400 Bad Request"]].map(([name, status], i) =>
      <div key={status} className={row}><code>name: {name}</code><span className={`text-primary-ink ${styles.land}`} style={delay((i + 1) * DURATION.base)}>✓ {status}</span></div>)}
  </div>;
}

function FormTrace() {
  return <div className="flex h-full flex-col bg-paper">
    <div className="flex h-10 shrink-0 items-center gap-4 border-b border-ink/10 bg-paper-2 px-4 text-xs">
      <span className="flex items-center gap-2 font-semibold"><span aria-hidden className="grid size-5 place-items-center rounded-sm bg-ink text-paper">A</span> Atlas</span>
      <span className="border-l border-ink/15 pl-4 text-ink/65">Workspace / Projects</span>
    </div>
    <div className={styles.appBody}>
      <div className={styles.projectList}>
        <h3 className="font-display text-base font-semibold">Projects</h3>
        <span className={styles.newButton}>+ New project</span>
        <div className="mt-7 grid grid-cols-[1fr_auto] gap-y-3 text-xs">
          <span className="text-ink/60">Project name</span><span className="text-ink/60">Owner</span>
          {["Website refresh", "Customer portal"].map(name => <div key={name} className="col-span-2 grid grid-cols-subgrid border-t border-ink/10 pt-2"><span>{name}</span><span>Design</span></div>)}
        </div>
      </div>
      <div className={styles.projectForm}>
        <h3 className="font-display text-base font-semibold">Create a project</h3>
        <p className="mt-3 text-xs font-medium">Project name</p>
        <div className="mt-1 flex h-8 items-center rounded-sm border border-primary-ink/60 px-2 text-sm">
          <span className={styles.typed}>Atlas</span>
        </div>
        <div className="mt-3 flex items-center gap-3"><span className={styles.submit}>Create project</span>
          <span className={`font-mono text-xs text-primary-ink ${styles.observation}`}>No error shown</span></div>
      </div>
      <div className={styles.pointer} aria-hidden><svg viewBox="0 0 24 26" className="size-5 fill-primary-ink stroke-paper"><path d="m2 2 18 12-8 1-4 8z"/></svg><span>Breaksmith</span></div>
    </div>
  </div>;
}

function UnitTests() {
  return <div className={page}><p className={file}>validName.test.ts</p>
    {['expect(validName("Atlas")).toBe(true)', 'expect(validName("")).toBe(false)'].map((line, i) =>
      <div key={line} className="overflow-hidden border-t border-ink/10 py-2"><code className={`relative inline-block max-w-full break-all whitespace-pre-wrap text-xs sm:text-sm ${styles.code}`} style={{ "--line-delay": `${i * DURATION.slow}s` } as CSSProperties}>{line}</code></div>)}
    <p className={`font-mono text-xs text-primary-ink ${styles.land}`} style={delay(DURATION.reveal + DURATION.slow)}>✓ Both cases pass</p>
  </div>;
}

function Report() {
  return <div className={page}>
    <p className="mb-1 font-mono text-xs text-primary-ink">Bug report</p>
    <p className="mb-2 font-display text-base font-semibold leading-tight">Empty name fails silently</p>
    {["API rejects the request · HTTP 400", "Form shows no validation message", "Unit tests confirm the validator passes"].map((item, i) =>
      <p key={item} className={`flex items-center gap-2 border-t border-ink/10 py-1 text-xs sm:text-sm ${styles.land}`} style={delay(i * DURATION.fast)}>
        <span className="size-1 rounded-full bg-primary-ink" />{item}</p>)}
  </div>;
}

const scenes = [CodeGraph, ApiChecks, FormTrace, UnitTests, Report];

export default function BreaksmithWorkflow({ step, paused, onSelect }: {
  step: number;
  paused: boolean;
  onSelect: (step: number) => void;
}) {
  return (
    <figure className={`${styles.console} min-w-0 overflow-hidden rounded-md bg-paper text-left text-ink shadow-lg lg:col-span-6`}
      data-paused={paused}
      style={{
        "--base": `${DURATION.base}s`, "--slow": `${DURATION.slow}s`,
        "--trace": `${DURATION.reveal * 5}s`, "--out": `cubic-bezier(${EASE_OUT})`, "--in-out": `cubic-bezier(${EASE_IN_OUT})`,
      } as CSSProperties}>
      <figcaption className="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper-2 px-4 py-2 font-mono text-xs sm:px-6 lg:py-3">
        <span className="flex items-center gap-2 font-semibold text-ink"><span aria-hidden className="text-primary-ink">⌘</span> Breaksmith</span>
        <span className="text-ink/65">Project creation demo</span>
      </figcaption>
      <div id="breaksmith-scene" className="relative">
        <div className="flex items-baseline gap-3 border-b border-ink/10 px-4 py-2 sm:px-6 lg:py-3"><span className="shrink-0 font-mono text-xs text-primary-ink">0{step + 1} / 05</span>
          <h2 className="font-display text-sm font-semibold lg:text-base">{QA_STEPS[step].title}</h2></div>
        <div className="relative h-44 sm:h-52 lg:h-56">
          {scenes.map((Scene, i) => <div key={QA_STEPS[i].label} aria-hidden={step !== i} data-active={step === i}
            className={styles.scene}><Scene /></div>)}
        </div>
      </div>
      <div role="group" aria-label="Choose workflow step" className="grid grid-cols-5 border-t border-ink/10">
        {QA_STEPS.map((item, i) => <button key={item.label} type="button" aria-pressed={i === step} aria-controls="breaksmith-scene"
          aria-label={`Step ${i + 1}: ${item.title}`} onClick={() => onSelect(i)}
          className={`min-h-9 border-t-2 font-sans text-xs font-medium lg:min-h-11 ${i === step ? "border-primary-ink bg-primary-ink/5 text-primary-ink" : "border-transparent text-ink/65 hover:text-ink"}`}>
          {item.label}</button>)}
      </div>
    </figure>
  );
}
