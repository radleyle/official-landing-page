export const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "Rust", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    category: "Backend & cloud",
    skills: ["Node.js", "Firebase", "Stripe", "Docker", "AWS", "Vercel", "GitHub"],
  },
  {
    category: "AI / ML",
    skills: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Hugging Face",
      "LangChain",
      "Anaconda",
    ],
  },
];

export const allSkills = skillGroups.flatMap((group) => group.skills);
