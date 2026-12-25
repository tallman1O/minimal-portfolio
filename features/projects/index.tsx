import Image from "next/image";
import { ArrowUpRight, Github, Globe, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/common/button";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "@/components/ui/panel";
import { SnowLedge } from "@/features/snow";
import { cn } from "@/lib/utils";
import { USER } from "@/data/user";
import { GITHUB_URL } from "@/lib/url";
import { ProjectsInterface } from "@/types/user";

function DescriptionWithUnderline({
  text,
  underline,
}: {
  text: string;
  underline?: string;
}) {
  if (!underline || !text.includes(underline)) {
    return (
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    );
  }
  const [before, ...rest] = text.split(underline);
  const after = rest.join(underline);
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {before}
      <span className="text-foreground underline decoration-foreground/30 underline-offset-4">
        {underline}
      </span>
      {after}
    </p>
  );
}

function ProjectCard({ project }: { project: ProjectsInterface }) {
  return (
    <article
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-card transition-colors duration-300 hover:border-foreground/20",
      )}
    >
      {/* Preview — neutral frame for screenshots */}
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <Image
          src={project.src}
          alt={`${project.project_name} preview`}
          fill
          className={cn(
            "object-cover",
            project.imageAlign === "left" ? "object-left-top" : "object-top",
          )}
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized
        />
        <div className="absolute right-3 top-3 z-10 flex flex-wrap justify-end gap-2">
          {project.live_link ? (
            <a
              href={project.live_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 focus-ring rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-black"
            >
              <Globe className="size-3.5 shrink-0" aria-hidden />
              Website
            </a>
          ) : null}
          {project.github_link ? (
            <a
              href={project.github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 focus-ring rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-black"
            >
              <Github className="size-3.5 shrink-0" aria-hidden />
              Source
            </a>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 border-t border-border bg-card p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {project.project_name}
          </h3>
          {(project.live_link ?? project.github_link) ? (
            <a
              href={project.live_link ?? project.github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/open focus-ring -m-1 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
              aria-label={`Open ${project.project_name}`}
            >
              <ArrowUpRight className="size-5 transition-transform duration-300 ease-out-soft group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5" />
            </a>
          ) : null}
        </div>
        <p className="-mt-2 text-xs tabular-nums text-muted-foreground">{project.date_range}</p>
        <DescriptionWithUnderline
          text={project.description}
          underline={project.descriptionUnderline}
        />
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech_stack.map((tag) => (
            <li key={tag}>
              <span
                className={cn(
                  "inline-block rounded-full border border-dashed border-border bg-muted/40 px-2.5 py-0.5",
                  "text-xs text-foreground/80",
                )}
              >
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Panel id="projects">
      <PanelHeader>
        <PanelTitle>Projects.</PanelTitle>
      </PanelHeader>
      <PanelContent className="px-0 py-6">
        <>
          <div className="grid gap-6 px-4 md:grid-cols-2">
            {USER.projects.map((project) => (
              // The card clips its contents, so its snow sits on this wrapper
              <div key={project.id} className="relative flex">
                <SnowLedge depth={16} radius={14} />
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-center px-4 pt-4">
            <Button asChild variant="outline" size="sm" className="group">
              <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" aria-hidden />
                More on GitHub
                <ExternalLink
                  className="size-3.5 text-muted-foreground transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </Button>
          </div>
        </>
      </PanelContent>
    </Panel>
  );
}

export default Projects;
