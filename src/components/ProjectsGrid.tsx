"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { additionalProjects, projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import { ProjectSpotlightCards } from "./ui/SpotlightCard";

function AdditionalProjectRow({ project }: { project: Project }) {
  const repoUrl = project.repoUrl || project.backendRepo || project.frontendRepo;

  return (
    <li className="group rounded-xl border border-zinc-800/70 bg-zinc-900/30 p-5 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/60">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-red-400 mb-1.5">
            <span>{project.role}</span>
            <span>•</span>
            <span className="text-zinc-500">{project.period}</span>
          </div>
          <h3 className="text-base font-semibold text-zinc-100 group-hover:text-red-300 transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3 self-start sm:self-center">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Repositório de ${project.title}`}
              className="text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demo de ${project.title}`}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            Detalhes
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </li>
  );
}

export function ProjectsGrid() {
  return (
    <section id="projects" className="py-16 md:py-20 px-4 sm:px-6 relative bg-zinc-950">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col gap-2 mb-9">
          <span className="font-mono text-xs text-red-400 uppercase tracking-widest">
            Portfólio
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 tracking-tight">
            Projetos em Destaque
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl">
            Projetos acadêmicos, pessoais e aplicados a problemas reais, com
            foco em APIs, automação, IA, dados e desenvolvimento web.
          </p>
        </div>

        <ProjectSpotlightCards projects={projects} />

        {additionalProjects.length > 0 && (
          <div className="mt-14 md:mt-16">
            <div className="flex flex-col gap-2 mb-6">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                Projetos adicionais
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-200 tracking-tight">
                Mais projetos
              </h3>
            </div>
            <ul className="space-y-4">
              {additionalProjects.map((project) => (
                <AdditionalProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
