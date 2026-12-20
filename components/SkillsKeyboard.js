"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiVercel,
  SiVite,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiHuggingface,
  SiAnaconda,
  SiRust,
  SiFirebase,
  SiStripe,
  SiLangchain,
  SiDocker,
  SiAmazon,
} from "react-icons/si";

const SKILL_KEYS = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  Python: { icon: SiPython, color: "#3776AB" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  GitHub: { icon: FiGithub, color: "#FFFFFF" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss3, color: "#1572B6" },
  Vercel: { icon: SiVercel, color: "#FFFFFF" },
  Vite: { icon: SiVite, color: "#646CFF" },
  TensorFlow: { icon: SiTensorflow, color: "#FF6F00" },
  Java: { image: "/images/java_original_logo.png", color: "#FF0000" },
  PyTorch: { icon: SiPytorch, color: "#EE4C2C" },
  "scikit-learn": { icon: SiScikitlearn, color: "#F7931E" },
  Pandas: { icon: SiPandas, color: "#130654" },
  NumPy: { icon: SiNumpy, color: "#4DABCF" },
  "Hugging Face": { icon: SiHuggingface, color: "#FF6B6B" },
  Anaconda: { icon: SiAnaconda, color: "#44A833" },
  Rust: { icon: SiRust, color: "#DEA584" },
  Firebase: { icon: SiFirebase, color: "#FFCA28" },
  Stripe: { icon: SiStripe, color: "#635BFF" },
  LangChain: { icon: SiLangchain, color: "#FFFFFF" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  AWS: { icon: SiAmazon, color: "#FF9900" },
};

// Row offsets are in key widths, mimicking a staggered physical keyboard.
const ROWS = [
  { offset: 0, dim: true, keys: ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9"] },
  {
    offset: 0,
    keys: ["1", "React", "Next.js", "TypeScript", "Node.js", "Python", "Tailwind CSS", "GitHub", "9"],
  },
  {
    offset: 0.4,
    keys: ["Q", "JavaScript", "HTML", "CSS", "Vercel", "Vite", "TensorFlow", "Java", "O"],
  },
  {
    offset: 0.8,
    keys: ["A", "PyTorch", "scikit-learn", "Pandas", "NumPy", "Hugging Face", "Anaconda", "K", "L"],
  },
  {
    offset: 0.4,
    keys: ["Z", "Rust", "Firebase", "Stripe", "LangChain", "Docker", "AWS", "⌫", "↵"],
  },
];

const EDGE_KEYS = new Set(["⌫", "↵"]);

const keyBase =
  "relative w-[var(--key)] h-[var(--key)] shrink-0 rounded-lg border border-white/30 bg-white/[0.08] shadow-lg";

function DecorativeKey({ label, dim }) {
  return (
    <div
      aria-hidden="true"
      className={`${keyBase} flex items-center justify-center ${dim ? "opacity-60" : ""}`}
    >
      <span className="text-[length:clamp(0.5rem,1.4vw,0.875rem)] font-medium text-white/70">
        {label}
      </span>
    </div>
  );
}

function SkillKey({ name, active, onActivate, onDeactivate }) {
  const { icon: Icon, image, color } = SKILL_KEYS[name];

  return (
    <motion.button
      type="button"
      aria-label={name}
      className={`${keyBase} flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active ? "z-20" : ""
      }`}
      animate={
        active
          ? { y: -5, scale: 1.08, boxShadow: `0 0 32px 8px ${color}` }
          : { y: 0, scale: 1, boxShadow: `0 0 0 0 ${color}00` }
      }
      transition={{ duration: 0.2 }}
      whileTap={{ scale: 0.95 }}
      onPointerEnter={() => onActivate(name)}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") onDeactivate(name);
      }}
      onFocus={() => onActivate(name)}
      onBlur={() => onDeactivate(name)}
      onClick={() => onActivate(name)}
    >
      {image ? (
        <span className="relative w-[65%] h-[65%]">
          <Image src={image} alt="" fill sizes="64px" className="object-contain" />
        </span>
      ) : (
        <Icon size="55%" style={{ color }} aria-hidden="true" />
      )}
      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-md border border-white/15 bg-[#0c0c0e] px-2 py-1 text-xs font-medium text-foreground shadow-lg"
        >
          {name}
        </span>
      )}
    </motion.button>
  );
}

export default function SkillsKeyboard() {
  const [activeSkill, setActiveSkill] = useState(null);

  const deactivate = (name) =>
    setActiveSkill((current) => (current === name ? null : current));

  return (
    <div className="skills-keyboard keyboard-fade-mask py-4">
      {ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex gap-[var(--gap)] mb-[var(--gap)]"
          style={{ paddingLeft: `calc(var(--key) * ${row.offset})` }}
        >
          {row.keys.map((key) =>
            SKILL_KEYS[key] ? (
              <SkillKey
                key={key}
                name={key}
                active={activeSkill === key}
                onActivate={setActiveSkill}
                onDeactivate={deactivate}
              />
            ) : (
              <DecorativeKey key={key} label={key} dim={row.dim || EDGE_KEYS.has(key)} />
            )
          )}
        </div>
      ))}

      <div
        aria-hidden="true"
        className="h-[calc(var(--key)*0.6)] rounded-lg border border-white/30 bg-white/[0.08] shadow-lg opacity-60"
        style={{
          marginLeft: "calc(var(--key) * 1.2)",
          marginRight: "calc(var(--key) * 0.4)",
        }}
      />
    </div>
  );
}
