import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
  ImageIcon,
  Mail,
} from "lucide-react";
import { allProjects } from "@/data/projects";
import { profileData } from "@/data/profile";

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const project = allProjects.find((p) => p.slug === params.slug);

  if (!project) {
    return { title: "Projeto não encontrado | Luc.dev" };
  }

  return {
    title: `${project.title} | Luc.dev`,
    description: project.description,
  };
}

export default async function ProjectDetails(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const project = allProjects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-red-400 transition-colors mb-8 md:mb-10 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Voltar para projetos
        </Link>

        <div className="border-b border-zinc-800/80 pb-7 mb-8 md:mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-red-400 mb-3">
            <span>{project.role}</span>
            <span>•</span>
            <span>{project.period}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-zinc-100 [overflow-wrap:anywhere]">
            {project.title}
          </h1>

          <p className="text-lg text-zinc-400 leading-relaxed max-w-3xl">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-red-700/90 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-red-800/20"
              >
                <span>Repositório</span>
                <ExternalLink size={16} />
              </a>
            )}

            {project.backendRepo && (
              <a
                href={project.backendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-red-700/90 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-red-800/20"
              >
                <span>Repositório Backend</span>
                <ExternalLink size={16} />
              </a>
            )}

            {project.frontendRepo && (
              <a
                href={project.frontendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-200 text-sm font-medium transition-colors flex items-center gap-2"
              >
                <span>Repositório Frontend</span>
                <ExternalLink size={16} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors flex items-center gap-2"
              >
                <span>Acessar Aplicação</span>
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {project.gallery && project.gallery.length > 0 ? (
          <section className="mb-10 space-y-6 md:space-y-8">
            <h2 className="text-lg font-semibold text-zinc-200 flex items-center gap-2">
              <ImageIcon size={18} className="text-red-400" />
              Demonstração Visual
            </h2>

            <div className="grid grid-cols-1 gap-8">
              {project.gallery.map((item, idx) => (
                <figure
                  key={idx}
                  className="group rounded-2xl bg-zinc-900/40 border border-zinc-800/80 overflow-hidden shadow-xl"
                >
                  <div className="relative w-full bg-zinc-950">
                    <Image
                      src={item.url}
                      alt={
                        item.caption || `${project.title} - Imagem ${idx + 1}`
                      }
                      width={1200}
                      height={675}
                      className="w-full h-auto object-cover rounded-t-2xl transition-transform duration-300 group-hover:scale-[1.005]"
                      priority={idx === 0}
                    />
                  </div>
                  {item.caption && (
                    <figcaption className="p-3 sm:p-4 border-t border-zinc-800/60 bg-zinc-900/60 text-xs md:text-sm text-zinc-400 font-mono flex items-start gap-2">
                      <span className="text-red-400 font-bold">
                        #0{idx + 1}
                      </span>
                      <span className="min-w-0 [overflow-wrap:anywhere]">{item.caption}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        ) : (
          project.imageUrl && (
            <div className="relative w-full h-64 md:h-105 rounded-2xl overflow-hidden border border-zinc-800/80 mb-12 shadow-2xl">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover object-top"
                priority
              />
            </div>
          )
        )}

        <div className="space-y-8 md:space-y-10">
          <section className="bg-zinc-900/30 border border-zinc-800/60 rounded-xl p-5 sm:p-6 md:p-8">
            <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
              <Layers size={18} className="text-red-400" />
              Visão Geral do Sistema
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              {project.fullDescription}
            </p>
          </section>

          {project.features && project.features.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-red-400" />
                Principais Funcionalidades
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-3 sm:p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/50 text-sm text-zinc-300 flex items-start gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
                <Cpu size={18} className="text-red-400" />
                Arquitetura e Destaques Técnicos
              </h2>
              <ul className="space-y-3">
                {project.architecture.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-zinc-400 bg-zinc-900/20 border border-zinc-800/40 rounded-lg p-4 font-mono"
                  >
                    ⚡ {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
              Tecnologias Utilizadas
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="project-tag project-tag--red"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section className="border-t border-zinc-800/60 pt-8 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-red-400 transition-colors group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Voltar para projetos
            </Link>
            <div className="flex items-center gap-4">
              <a
                href={profileData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                GitHub
                <ExternalLink size={14} />
              </a>
              <a
                href={`mailto:${profileData.links.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-700/90 hover:bg-red-700 text-white text-sm font-medium transition-colors"
              >
                Falar comigo
                <Mail size={14} />
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
