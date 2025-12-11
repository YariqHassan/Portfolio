import { Section, SectionHeader, Container, Card } from "@/components/ui";
import { personalInfo, stats, education, experience } from "@/data/portfolio";
import { MapPin, Mail, Phone, Globe, Briefcase, GraduationCap } from "lucide-react";

/**
 * About section with personal info, stats, education, and experience
 */
export function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHeader
          title="About Me"
          subtitle="Get to know more about my background and experience"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Personal Info Card */}
          <Card>
            <h3 className="text-lg font-semibold mb-6">Personal Info</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoItem
                icon={<MapPin className="w-4 h-4" />}
                label="Location"
                value={personalInfo.location}
              />
              <InfoItem
                icon={<Mail className="w-4 h-4" />}
                label="Email"
                value={personalInfo.email}
              />
              <InfoItem
                icon={<Phone className="w-4 h-4" />}
                label="Phone"
                value={personalInfo.phone}
              />
              <InfoItem
                icon={<Globe className="w-4 h-4" />}
                label="Languages"
                value={personalInfo.languages.join(", ")}
              />
            </div>
          </Card>

          {/* Stats Card */}
          <Card>
            <h3 className="text-lg font-semibold mb-6">Quick Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Experience & Education */}
        <div className="grid gap-8 lg:grid-cols-2 mt-8">
          {/* Experience */}
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Experience</h3>
            </div>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="relative pl-6 border-l-2 border-border"
                >
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary" />
                  <h4 className="font-medium">{exp.role}</h4>
                  <p className="text-sm text-muted">{exp.company}</p>
                  <p className="text-xs text-muted mt-1">{exp.period}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Education */}
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-6 border-l-2 border-border"
                >
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary" />
                  <h4 className="font-medium">{edu.degree}</h4>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 rounded-lg bg-accent text-muted">{icon}</div>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
