"use client";

import SkillsKeyboard from "../SkillsKeyboard";
import { skillGroups } from "../../lib/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 border-t border-border overflow-hidden">
      <div className="section-container mb-12">
        <p className="section-label">Technical stack</p>
        <h2 className="section-title">Skills</h2>
        <p className="text-muted mt-4 max-w-xl">
          Hover, focus, or tap a key to see the technology.
        </p>
      </div>

      <SkillsKeyboard />

      <div className="section-container mt-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-medium text-foreground mb-3">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
