"use client";

import { Section, SectionHeader, Container, Card, ProgressBar } from "@/components/ui";
import { skills } from "@/data/portfolio";

/**
 * Skills section with animated progress bars
 */
export function Skills() {
  return (
    <Section id="skills" className="bg-accent/30">
      <Container>
        <SectionHeader
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="max-w-3xl mx-auto">
          <Card>
            <div className="grid gap-6 md:grid-cols-2">
              {skills.map((skill, index) => (
                <ProgressBar
                  key={index}
                  label={skill.name}
                  value={skill.percentage}
                />
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
