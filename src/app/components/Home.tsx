import { Link } from "react-router";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Github, Linkedin, Mail, ArrowRight, Code2 , Download ,Sparkles , ChevronUp , ChevronDown , Check , Copy} from "lucide-react";
import Profile from "../assets/big_size_profile_croped.jpg";

const AI_PROMPT = `I'm evaluating a developer's portfolio and I'd love your help understanding the business value and proven track record of their background in plain, everyday language — no tech jargon needed.
Here's who they are:

    Name: John Doe
    Role: Full Stack Developer & Mobile App Developer
    Experience: one year of consistent delivery, 3 successfully completed projects, and a proven track record with 2 clients.

What they build:

    Web applications: Complete websites and web apps, from the visual interface users see to the server and database behind the scenes (e.g., online stores, dashboards, delivery systems).
    Mobile apps: Apps for both iPhone and Android using a single codebase, which efficiently reduces time-to-market and development costs.

Their main technologies (in plain terms):

    React & Next.js: Builds the fast, interactive part of websites that users see and click.
    Node.js & Express: Builds the secure "engine room" behind the scenes that handles data and business logic.
    MongoDB & PostgreSQL: Reliably stores and manages all the app's critical data.
    React Native: Turns web code into high-quality, real mobile apps for iOS and Android.
    Docker & Linux: Ensures apps are scalable, secure, and can handle high traffic reliably.
    Nginx & SSL: Keeps apps fast, protected, and properly connected to the internet.

Please answer these questions in simple, non-technical language:

    Based on this profile, what specific business problems is this developer uniquely positioned to solve?
    What types of projects would be an ideal fit for their specific skill set?
    How does their track record (1 year, 3 projects) translate to reliability and reduced risk for a new client?
    What are the key advantages of hiring this developer for a web or mobile product?

Keep the answer friendly, encouraging, and easy to understand for someone who has never hired a developer before.`;

function NonTechPrompt() {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(AI_PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mb-20 rounded-xl border bg-card overflow-hidden">
      {/* Top strip */}
      <div className="flex items-center gap-3 px-6 py-4 border-b bg-secondary/40">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">
            Not from a tech background? That's totally fine.
          </p>
          <p className="text-xs text-muted-foreground">
            Use AI to get a plain-English breakdown of my experience and whether I'm a good fit for you.
          </p>
        </div>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
        >
          {expanded ? (
            <>Hide <ChevronUp className="w-3.5 h-3.5" /></>
          ) : (
            <>See how <ChevronDown className="w-3.5 h-3.5" /></>
          )}
        </button>
      </div>

      {/* Expanded body */}
      {expanded && (
        <div className="px-6 py-5">
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            Copy the prompt below and paste it into{" "}
            <span className="font-medium text-foreground">ChatGPT, Claude, Gemini</span>
            {" "}— any AI you prefer. It will explain my work and skills in simple, everyday language and tell you if I'm a good match for your project.
          </p>

          {/* Prompt preview box */}
          <div className="relative rounded-lg border bg-muted/40 p-4 mb-4">
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4 pr-2 font-mono">
              {AI_PROMPT}
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-10 rounded-b-lg bg-gradient-to-t from-muted/60 to-transparent pointer-events-none" />
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handleCopy}
              variant={copied ? "secondary" : "default"}
              className="gap-2 transition-all duration-200"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy the prompt
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground">
              Then paste it into any AI chat — it takes 30 seconds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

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
      <NonTechPrompt/>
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
