"use client";

import type React from "react";

import { useEffect, useMemo, useState } from "react";
import { useUIStore, type AppKey } from "@/lib/ui-store";
import Eyes from "./components/Eyes";
import Dock from "./components/Dock";
import DesktopWindow from "./components/Window";
import CommandPalette from "./components/CommandPalette";

type WindowSpec = {
  key: Exclude<AppKey, "palette" | null>;
  title: string;
  content: React.ReactNode;
};

function AboutContent() {
  return (
    <div className="p-5 md:p-6">
      <h1 className="font-black leading-none" style={{ fontSize: 52 }}>
        Hello, I&apos;m Shaurya Sinha.
      </h1>
      <p className="mt-4 text-lg">
        Full Stack Developer | Machine Learning Engineer | Building scalable applications with modern AI/ML technologies
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {[
          "Python",
          "TypeScript",
          "PyTorch",
          "Transformers",
          "Next.js",
          "System Design",
          "NLP",
          "Diffusion Models",
        ].map((chip) => (
          <span
            key={chip}
            className="text-sm font-semibold px-3 py-1 rounded-md border-[3px] border-black"
            style={{ backgroundColor: "#FF2E63", color: "#000" }}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectsContent() {
  const projects = [
    {
      title: "Merydian",
      description: "Group travel planning for multiple families, combining a constraint solver with AI-powered feedback to build and adapt itineraries around budgets, pace, and interests.",
      tech: ["React", "FastAPI", "PostgreSQL", "Redis", "OR-Tools"],
      status: "Featured",
      githubUrl: "https://github.com/Shaurya-Sinha3301/Merydian",
      demoUrl: "https://merydian-eta.vercel.app",
    },
    {
      title: "InvoiceGuard",
      description: "An approval-gated platform for invoices and expense claims, combining AI document extraction with rule-based checks, human review, and an auditable decision trail.",
      tech: ["Python", "React", "PostgreSQL", "Redis", "MCP"],
      status: "Featured",
      githubUrl: undefined,
      demoUrl: "https://web-teal-two-10.vercel.app/",
    },
    {
      title: "OceanEYE-Taxa",
      description: "eDNA Based Biodiversity Analysis - Fine-tuned transformer-based sequence model for eDNA taxonomic classification with model pruning and scaling strategies",
      tech: ["Python", "Transformers", "System Design", "DBMS"],
      status: "Active",
      githubUrl: "https://github.com/Shaurya-Sinha3301/OceanEYE-Taxa",
    },
    {
      title: "Corrective Diffusion for Cloud Nowcasting",
      description: "Designed a corrective diffusion framework for spatio-temporal cloud nowcasting, enabling multi-step future prediction of cloud cover patterns",
      tech: ["Diffusion Models", "PyTorch", "Computer Vision"],
      status: "Active",
      githubUrl: "https://github.com/Shaurya-Sinha3301/Corrective-Diffusion-Cloud-Nowcasting",
    },
    {
      title: "Neo-Brutalist Portfolio",
      description: "Interactive desktop-style portfolio using Next.js App Router, featuring draggable windows, command palette navigation, and modular UI state management",
      tech: ["Next.js", "TypeScript", "System Design", "p5.js"],
      status: "Live",
      githubUrl: "https://github.com/Shaurya-Sinha3301/portfolio",
    },
    {
      title: "MentalMind - Mental Well-being App",
      description: "Full-stack application to analyze user journal entries and generate emotional well-being insights using advanced NLP and sentiment analysis techniques",
      tech: ["Python", "NLP", "React", "API Design"],
      status: "Active",
      githubUrl: "https://github.com/Shaurya-Sinha3301/MentalMind",
    },
  ];

  return (
    <div className="p-4 md:p-5">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, i) => (
          <div
            key={i}
            className="block p-4 border-[3px] border-black bg-white shadow-[6px_6px_0_0_#000] group"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-black group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <span
                className={`text-xs px-2 py-1 rounded border-2 border-black font-semibold ${
                  project.status === "Featured"
                    ? "bg-yellow-200"
                    : project.status === "Active"
                    ? "bg-green-200"
                    : project.status === "In Progress"
                    ? "bg-yellow-200"
                    : project.status === "Planning"
                    ? "bg-blue-200"
                    : project.status === "Live"
                    ? "bg-purple-200"
                    : "bg-gray-200"
                }`}
              >
                {project.status}
              </span>
            </div>
            <p className="text-sm mb-3">{project.description}</p>
            <div className="flex flex-wrap gap-1">
              {project.tech.map((tech, j) => (
                <span
                  key={j}
                  className="text-xs px-2 py-1 bg-gray-100 border border-black rounded font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-4 text-xs font-semibold">
              {project.githubUrl && <a className="hover:text-blue-600" href={project.githubUrl} target="_blank" rel="noopener noreferrer">View on GitHub →</a>}
              {"demoUrl" in project && project.demoUrl && <a className="hover:text-blue-600" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo →</a>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhilosophyContent() {
  const thoughts = [
    "Code with purpose, build with passion.",
    "Innovation happens at the intersection of curiosity and persistence.",
    "Clean code is not just about syntax, it's about clarity of thought.",
    "The best solutions are simple, elegant, and scalable.",
  ];
  return (
    <div className="p-5 grid gap-4 md:grid-cols-2">
      {thoughts.map((t, i) => (
        <div
          key={i}
          className="p-4 border-[3px] border-black bg-white shadow-[6px_6px_0_0_#000] text-lg font-semibold"
        >
          {t}
        </div>
      ))}
    </div>
  );
}

function ResumeContent() {
  const cards = [
    {
      title: "Work",
      body: "Full Stack Developer | Building innovative solutions with modern tech stacks",
    },
    {
      title: "Tech",
      body: "Python, PyTorch, Transformers, TypeScript, Next.js, System Design, NLP, Diffusion Models",
    },
    {
      title: "Focus",
      body: "Machine Learning, Computer Vision, NLP, Cloud Computing, and Full-Stack Development",
    },
    { title: "Education", body: "Computer Science & Engineering" },
  ];
  return (
    <div className="p-5 grid gap-4 md:grid-cols-2">
      {cards.map((c, i) => (
        <div
          key={i}
          className="p-4 border-[3px] border-black bg-white shadow-[6px_6px_0_0_#000]"
        >
          <div className="text-xl font-black">{c.title}</div>
          <div className="mt-2">{c.body}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  const [openApps, setOpenApps] = useState<Exclude<AppKey, "palette" | null>[]>(
    ["about"]
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const setActiveApp = useUIStore((s) => s.setActiveApp);
  const activeApp = useUIStore((s) => s.activeApp);

  useEffect(() => {
    setActiveApp("about");
  }, [setActiveApp]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (paletteOpen) {
          setPaletteOpen(false);
          setActiveApp(null);
          return;
        }
        if (openApps.length > 0) {
          const top = openApps[openApps.length - 1];
          closeApp(top);
          return;
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, openApps]);

  const windows: WindowSpec[] = useMemo(
    () => [
      { key: "about", title: "About", content: <AboutContent /> },
      { key: "projects", title: "Projects", content: <ProjectsContent /> },
      {
        key: "philosophy",
        title: "Philosophy",
        content: <PhilosophyContent />,
      },
      { key: "resume", title: "Resume", content: <ResumeContent /> },
    ],
    []
  );

  function openApp(app: Exclude<AppKey, "palette" | null>) {
    setOpenApps((prev) => {
      if (prev.includes(app)) {
        const without = prev.filter((a) => a !== app);
        return [...without, app];
      }
      return [...prev, app];
    });
    setActiveApp(app);
  }

  function closeApp(app: Exclude<AppKey, "palette" | null>) {
    setOpenApps((prev) => prev.filter((a) => a !== app));
    setActiveApp(null);
  }

  function focusApp(app: Exclude<AppKey, "palette" | null>) {
    setOpenApps((prev) => {
      const without = prev.filter((a) => a !== app);
      return [...without, app];
    });
    setActiveApp(app);
  }

  function resetAll() {
    setOpenApps(["about"]);
    setPaletteOpen(false);
    setActiveApp("about");
  }

  return (
    <main className="fixed inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#FAFAF0",
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 8px),
            repeating-linear-gradient(90deg, rgba(0,0,0,0.04) 0, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 8px)
          `,
          backgroundSize: "8px 8px, 8px 8px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "2px 2px",
        }}
      />

      <Eyes activeApp={activeApp ?? null} />

      <div className="absolute inset-0 z-10">
        {windows
          .filter((w) => openApps.includes(w.key))
          .map((w) => {
            const zIndex = 100 + openApps.indexOf(w.key);
            return (
              <DesktopWindow
                key={w.key}
                appKey={w.key}
                title={w.title}
                zIndex={zIndex}
                onClose={() => closeApp(w.key)}
                onFocus={() => focusApp(w.key)}
              >
                {w.content}
              </DesktopWindow>
            );
          })}
      </div>

      <div className="absolute left-0 right-0 bottom-6 z-20 flex justify-center">
        <Dock
          activeApp={activeApp ?? null}
          onOpen={(k) => openApp(k)}
          onOpenPalette={() => {
            setPaletteOpen(true);
            setActiveApp("palette");
          }}
        />
      </div>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={(o) => {
          setPaletteOpen(o);
          if (!o) setActiveApp(null);
          if (o) setActiveApp("palette");
        }}
        onAction={(k) => {
          openApp(k);
          setPaletteOpen(false);
        }}
        onReset={resetAll}
      />
    </main>
  );
}
