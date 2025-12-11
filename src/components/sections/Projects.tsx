import { Section, SectionHeader, Container, Card, Button } from "@/components/ui";
import { projects } from "@/data/portfolio";
import { ExternalLink } from "lucide-react";

/**
 * Projects section showcasing portfolio work
 */
export function Projects() {
  return (
    <Section id="projects" className="bg-accent/30">
      <Container>
        <SectionHeader
          title="Projects"
          subtitle="A selection of my recent work"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} hover className="group">
              {/* Project thumbnail placeholder */}
              <div className="aspect-video bg-accent rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                <span className="text-muted text-sm font-medium group-hover:scale-105 transition-transform">
                  {project.title}
                </span>
              </div>

              <h3 className="font-semibold mb-1">{project.title}</h3>
              <p className="text-sm text-muted mb-4">{project.description}</p>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                View Project
                <ExternalLink className="w-3 h-3" />
              </a>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
