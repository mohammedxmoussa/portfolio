import { Link } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Github, Linkedin, Mail, ArrowRight, Code2 , Download } from "lucide-react";
import Profile from "../assets/big_size_profile_croped.jpg";
export function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <p className="text-muted-foreground">Hi, I'm</p>
            <h1>Mohammed Moussa</h1>
            <h2 className="text-primary">Full Stack Developer</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Passionate MERN Stack and React Native developer specializing in building
            scalable web applications and cross-platform mobile apps. I turn ideas
            into elegant, user-friendly digital experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/cv_mohammed_moussa.pdf" download>
              <Button>
                Download CV <Download className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="mailto:mohammedxmoussa@gmail.com">
              <Button variant="outline">
                <Mail className="mr-2 w-4 h-4" />
                Contact Me
              </Button>
            </a>
          </div>
          {/* <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/mohammedxmoussa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/mohammedxmoussa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div> */}
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="w-72 h-72 rounded-full overflow-hidden border-1 border-light shadow-2xl">
              <img
                src={Profile}
                alt="Profile photo"
                className="w-full h-full object-cover"
              />
            </div>
            {/* <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3">
              <Code2 className="w-6 h-6" />
            </div> */}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl mb-2">2</p>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl mb-2">4</p>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl mb-2">2</p>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expertise */}
      <div className="mb-20">
        <h2 className="mb-8 text-center">What I Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="mb-3">Full Stack Web Development</h3>
              <p className="text-muted-foreground mb-4">
                Building robust, scalable web applications using the React and Nodejs. From RESTful APIs to
                interactive user interfaces.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Express.js</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Node.js</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="mb-3">Mobile App Development</h3>
              <p className="text-muted-foreground mb-4">
                Creating cross-platform mobile applications with React Native.
                Beautiful and high performance apps for both iOS and Android from a single
                codebase.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">React Native</Badge>
                <Badge variant="secondary">Expo</Badge>
                <Badge variant="secondary">iOS</Badge>
                <Badge variant="secondary">Android</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-accent rounded-lg p-8 text-center">
        <h2 className="mb-4">Let's Work Together</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities.
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>
        <Button size="lg">
          <Mail className="mr-2 w-4 h-4" />
          Get In Touch
        </Button>
      </div>
    </div>
  );
}
