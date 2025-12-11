import { Section, SectionHeader, Container, Card } from "@/components/ui";
import { services } from "@/data/portfolio";
import { Code, Zap, Search, Users, Lightbulb } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  search: <Search className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  lightbulb: <Lightbulb className="w-6 h-6" />,
};

/**
 * Services section showcasing what I offer
 */
export function Services() {
  return (
    <Section id="services">
      <Container>
        <SectionHeader
          title="What I Do"
          subtitle="Services I offer to help bring your ideas to life"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} hover>
              <div className="p-3 rounded-xl bg-accent w-fit mb-4">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted">{service.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
