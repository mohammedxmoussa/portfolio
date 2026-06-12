import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  Code2,
  Database,
  Smartphone,
  Cloud,
  Palette,
  Wrench,
  Server,
} from "lucide-react";

const skillCategories = [
  {
    id: 1,
    title: "Frontend Development",
    icon: Code2,
    skills: [
      { name: "React", level: 95 },
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "BootStrap CSS", level: 90 },
      { name: "TailWind CSS", level: 60 },
      { name: "Zustand / Context API", level: 85 },
      { name: "Next.js", level: 60 },
    ],
  },
  {
    id: 2,
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 90 },
      { name: "RESTful APIs", level: 90 },
      { name: "MVC / Feature-first architecture", level: 90 },
      { name: "Zod", level: 80 },
      { name: "AI integeration in customer service", level: 60 },
    ],
  },
  {
    id: 3,
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      { name: "React Native", level: 90 },
      { name: "Expo", level: 85 },
      { name: "Mobile UI/UX", level: 85 },
    ],
  },
  {
    id: 4,
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 80 },
      { name: "Redis", level: 80 },
      { name: "Automated Backups ( scheduled \"local\" / external service )" , level : 80 }
    ],
  },
  {
    id: 5,
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "Docker", level: 80 },
      { name: "Linux", level: 80 },
      { name: "Automated & scheduled backups", level: 80 },
      { name: "VPN server configuration & security / wireguard", level: 70 },

    ],
  },
  {
    id: 6,
    title: "Tools & Others",
    icon: Wrench,
    skills: [
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 90 },
      { name: "Figma", level: 80 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
];

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "FCM notifications",
  "Zustand",
  "Next.js",
  "Tailwind CSS",
  "Material-UI",
  "Socket.io",
  "REST APIs",
  "Git",
  "Expo",
  "HTML5",
  "CSS3",
  "Sass",
];

export function Skills() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4">Skills & Technologies</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A comprehensive overview of my technical skills and proficiency levels
          across various technologies and tools I use regularly.
        </p>
      </div>
      {/* Skill Categories with Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {skillCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="w-5 h-5" />
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress value={skill.level} />
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* All Technologies Badge Cloud */}
      <div className="mb-12">
        <h2 className="mb-6 text-center">Technologies I Work With</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6 text-center">
            <Palette className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="mb-2">UI/UX Design</h3>
            <p className="text-sm text-muted-foreground">
              Creating intuitive and visually appealing user interfaces with modern
              design principles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Code2 className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="mb-2">Clean Code</h3>
            <p className="text-sm text-muted-foreground">
              Writing maintainable, scalable code following best practices and
              design patterns
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Wrench className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="mb-2">Problem Solving</h3>
            <p className="text-sm text-muted-foreground">
              Analytical approach to complex challenges with efficient and
              innovative solutions
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
