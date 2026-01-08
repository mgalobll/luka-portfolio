import Image from "next/image";
import { Container } from "@/components/Container";
import { Nav } from "@/components/Nav";
import { ButtonLink } from "@/components/ButtonLink";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Badge } from "@/components/Badge";

const SOCIALS = {
  github: "https://github.com/mgalobll",
  linkedin: "https://www.linkedin.com/in/luka-mgaloblishvili/",
  email: "mailto:lukamga@icloud.com",
};

export default function Page() {
  return (
    <main>
      <Nav />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent2 blur-3xl" />
        </div>

        <Container>
          <div className="grid gap-10 py-14 md:grid-cols-[1.2fr,0.8fr] md:py-18 items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                <Badge>Integration Specialist</Badge>
                <Badge>B.S. CS · Summa Cum Laude</Badge>
              </div>

              <h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
                Hi, I’m Luka 👋
              </h1>

              <p className="text-base md:text-lg text-muted leading-relaxed max-w-2xl">
                My work focuses on building automation and intelligent, agent-driven workflows.
                <span className="block mt-2">
                  Beyond my day-to-day work, I enjoy exploring applied AI/ML, robotics, product development, and big data analytics.
                </span>
              </p>

              <div className="flex flex-wrap gap-3">
                <ButtonLink href="#projects" variant="primary">
                  View projects
                </ButtonLink>
                <ButtonLink href="/resume.pdf" external>
                  Resume
                </ButtonLink>
                <ButtonLink href={SOCIALS.github} external>
                  GitHub
                </ButtonLink>
                <ButtonLink href={SOCIALS.linkedin} external>
                  LinkedIn
                </ButtonLink>
              </div>

            </div>

            <div className="flex justify-center md:justify-end">
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-3xl border border-border bg-card/40 shadow-soft overflow-hidden">
                <Image
                  src="/headshot.png"
                  alt="Luka Mgaloblishvili headshot"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Content */}
      <Container>
        <Section
          id="projects"
          eyebrow="Selected work"
          title="Projects"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <ProjectCard
              title="Verification Services Platform"
              description="High-volume API layer integrating multiple third-party verification providers to process and validate hundreds of thousands of leads per day. Accepts standardized payloads, routes requests, and returns normalized responses with detailed status codes."
              tech={["FastAPI", "Docker", "Azure", "ClickHouse", "CI/CD"]}
            />
            <ProjectCard
              title="Integration Assistant"
              description="AI-powered assistant that parses PX API specs, validates test payloads, and explains errors in plain English — reducing publisher integration touchpoints."
              tech={["Python", "OpenAI API", "Pipedream", "Jina AI"]}
              links={[
                { label: "Live assistant", href: "https://chatgpt.com/g/g-6879cfaa7dec8191b6d101f4bd626a2c-px-integration-assistant-v2" },
              ]}
            />
            <ProjectCard
              title="Micromouse Robotics"
              description="Designed flood-fill maze-solving and PID lane-assist algorithms using Python and ROS, leading the team to 1st place at the IEEE Region 1 Micromouse Competition."
              tech={["Python", "ROS", "Control", "Algorithms"]}
              links={[
                { label: "GitHub", href: "https://github.com/Union-College-Robotics-Crew/RoadRunner_Winter2023" },
              ]}
            />
            <ProjectCard
              title="skedy"
              description="Group scheduling mobile app built with Flutter + Firebase. Led UI design and developed interactive calendar and group coordination flows."
              tech={["Flutter", "Firebase", "Git"]}
              links={[
                { label: "GitHub", href: "https://github.com/skeddyapp/app" },
              ]}
            />
            <ProjectCard
              title="KAMI 2 (JavaFX)"
              description="Desktop adaptation of the KAMI puzzle game with MVVM architecture. Released two major versions and expanded gameplay with additional shapes and animations."
              tech={["Java", "JavaFX", "MVVM", "Gradle"]}
              links={[
                { label: "GitHub", href: "https://github.com/mgalobll/csc-260-project2" },
              ]}
            />
            <ProjectCard
              title="WaiterBot (ROS)"
              description="ROS-based service robot using SLAM and speech recognition to deliver and clear orders autonomously."
              tech={["ROS", "SLAM", "Speech", "Robotics"]}
              links={[
                { label: "GitHub", href: "https://github.com/mgalobll/csc325-waiterbot" },
              ]}
            />
          </div>

          <div className="mt-6 text-sm text-muted">
            Some repositories are private due to course restrictions. Email{" "}
            <a className="underline hover:text-text" href="mailto:lukamga@icloud.com?subject=GitHub%20Access%20Request">
              lukamga@icloud.com
            </a>{" "}
            with subject <span className="text-text font-medium">“GitHub Access Request”</span> for viewing access.
          </div>

          <div className="mt-6">
            <ButtonLink href={SOCIALS.github} external>
              See more on GitHub →
            </ButtonLink>
          </div>
        </Section>

        <Section id="experience" eyebrow="Where I’ve worked" title="Experience">
          <div className="grid gap-5">
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">PX Inc — Integration Specialist</h3>
                <p className="text-sm text-muted">New York, NY · Jul 2024 – Present</p>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted list-disc pl-5">
                <li>Automated publisher onboarding with Python scripts and Jira workflows, raising SLA compliance from ~30% to 60%+.</li>
                <li>Built an AI-powered Integration Assistant to scrape specs, validate test leads, and answer client questions, cutting touchpoints by ~50%.</li>
                <li>Integrated verification services (e.g., TransUnion credit checks) via FastAPI, Docker, and Azure to enhance lead quality assurance.</li>
                <li>Launched Brand Explicit Consent product, coordinating with Engineering and driving publisher adoption.</li>
                <li>Mentor and manage a direct report, applying agile practices to ensure delivery and growth.</li>
              </ul>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/40 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">Evolutionary Robotics Lab — Research Assistant</h3>
                  <p className="text-sm text-muted">Schenectady, NY · Mar 2021 – Jul 2022</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted list-disc pl-5">
                  <li>Increased data collection by ~30% via 100+ 2D robot simulations (Java physics engine + Python MapElites).</li>
                  <li>Tripled research visualizations with Python scripts using Matplotlib + NumPy.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card/40 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">QARI Electric — Front-End Developer</h3>
                  <p className="text-sm text-muted">Tbilisi, Georgia · Jul 2023 – Aug 2023</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted list-disc pl-5">
                  <li>Doubled user engagement by building 8+ automated email templates and in-app messages with HTML, CSS, and JavaScript.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section id="education" eyebrow="Academia" title="Education">
          <div className="rounded-2xl border border-border bg-card/40 p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">Union College — B.S. Computer Science</h3>
              <p className="text-sm text-muted">Summa Cum Laude · GPA 3.96</p>
            </div>
            <p className="text-sm text-muted">
              Graduated June 2024 · Coursework: Data Structures, Algorithms, Large-Scale Software Design, Databases,
              User Interfaces, Artificial Intelligence, Big Data Analytics, Computer Architecture, Operating Systems,
              Programming Languages.
            </p>
            <div>
              <p className="text-sm font-semibold text-text">Extracurriculars</p>
              <ul className="mt-2 space-y-1 text-sm text-muted list-disc pl-5">
                <li>Co-President and Programming Lead, Union College Robotics Crew</li>
                <li>Member, Entrepreneurs of Nott</li>
                <li>Research Assistant, Evolutionary Robotics Lab</li>
                <li>Club Rugby Team</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Toolbox" title="Skills">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <h3 className="font-semibold">Languages</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Python · Java · C · SQL · JavaScript/TypeScript · Dart · Bash · HTML/CSS
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <h3 className="font-semibold">Frameworks & Libraries</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                FastAPI · Node.js · Flutter · Angular · ROS · Hugging Face (PyTorch) · OpenCV
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <h3 className="font-semibold">Platforms & Tools</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Docker · Azure · Supabase · Linux/Unix · Git · Pipedream
              </p>
            </div>
          </div>
        </Section>

        <Section id="about" eyebrow="A bit more" title="About">
          <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-3xl">
              I’m a Computer Science graduate (<span className="text-text font-medium">summa cum laude</span>) who enjoys building systems that automate workflows,
              connect APIs, and apply AI in practical ways. My work spans backend engineering, AI-powered tooling, and robotics —
              from high-volume verification services to autonomous maze-solving robots.
            </p>
            <p className="mt-4 text-sm md:text-base text-muted leading-relaxed max-w-3xl">
              Right now, I’m especially interested in backend systems, applied AI agents, and scalable automation tools.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Backend systems", "API integrations", "Automation", "AI agents", "Robotics"].map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Let’s talk" title="Contact">
          <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
            <p className="text-sm text-muted">
              The fastest way to reach me is email. I’m also active on LinkedIn.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={SOCIALS.email} external variant="primary">
                Email me
              </ButtonLink>
              <ButtonLink href={SOCIALS.linkedin} external>
                LinkedIn
              </ButtonLink>
              <ButtonLink href={SOCIALS.github} external>
                GitHub
              </ButtonLink>
              <ButtonLink href="/resume.pdf" external>
                Resume
              </ButtonLink>
            </div>
          </div>

          <footer className="py-10 text-xs text-muted">
            © {new Date().getFullYear()} Luka Mgaloblishvili · Built with Next.js + Tailwind · Deployed on Vercel
          </footer>
        </Section>
      </Container>
    </main>
  );
}
