import { useState, useEffect } from "react";

const email = "k.muthukumar90@yahoo.in";
const base = import.meta.env.BASE_URL;
const linkedin = "https://www.linkedin.com/in/muthukumark12/";
const github = "https://github.com/mov2day";
const projects = [
  [
    "Karate Workbench",
    "VS Code extension · 8,500+ Open VSX downloads",
    "I built a VS Code extension that generates Karate tests from API specifications. Its mutation testing feature changes a response and replays the assertions to show which changes the test misses.",
    "projects/karate-test-management/",
  ],
  [
    "QAControlTower",
    "Agent governance · Prototype",
    "In this prototype, a coding agent proposes a change and a second model reviews it. A human can inspect the diff, command output and exit code before deciding whether to accept the change.",
    "https://github.com/mov2day/QAControlTower",
  ],
  [
    "UnifiedTest",
    "Gradle plugin · OpenTelemetry",
    "I built a common reporting path for JUnit and TestNG. The plugin captures test events in Gradle, writes structured reports and exports execution data through OpenTelemetry.",
    "projects/unifiedtest/",
  ],
  [
    "AssertIQ",
    "Static analysis · CI",
    "A legacy suite can have years of unresolved findings. AssertIQ lets teams check JavaScript, TypeScript and pytest code against a baseline and block new issues introduced by a pull request.",
    "projects/assertiq/",
  ],
  [
    "QE-MCP",
    "Model Context Protocol · Python",
    "Before an agent writes a test, it needs to know which layer owns the behaviour. QE-MCP gives it access to repository-specific testing rules, validation steps and quality gates.",
    "projects/qe-mcp/",
  ],
] as const;
const notes = [
  ["Your Karate test failed in CI. Should AI fix it?", "karate-ci-failure-repair-evidence"],
  ["Your tests are green. Is your API covered?", "karate-api-coverage-openapi-gaps"],
  ["Generating Karate tests you can maintain", "openapi-to-karate-without-maintenance-nightmare"],
] as const;
const experience = [
  [
    "GLS IT Services",
    "Senior QA Engineer",
    "2022 – Present",
    "Alongside Android automation, I lead performance testing with k6. I built a Python and Grafana dashboard so teams can follow results during a run. I also developed reusable QA skills for GitHub Copilot and piloted Playwright workflows in VS Code.",
  ],
  [
    "Capgemini",
    "Test Lead",
    "2022",
    "I worked with product owners and developers in Wrocław to turn feature requirements into regression scenarios and extended the SpecFlow framework to support them.",
  ],
  [
    "Prenetics Innovation Labs",
    "Engineer Lead",
    "2021 – 2022",
    "I led daily QA operations, extended the existing framework to mobile applications and built an AWS Device Farm pipeline to run tests across real devices.",
  ],
  [
    "HCL Technologies",
    "Senior Technical Lead",
    "2018 – 2021",
    "I led and mentored 20+ engineers and worked with client leadership on a multiyear automation roadmap for infusion devices. I designed a shared Robot Framework platform, introduced robotic arms for physical tests and built a scheduler that assigned runs to available machines.",
  ],
  [
    "Capgemini India",
    "Associate Consultant",
    "2014 – 2018",
    "I coordinated the migration of test automation from Flex to HTML5 and added stability checks to Jenkins so developers could catch regressions earlier.",
  ],
  [
    "Cognizant Technology Solutions",
    "Programmer Analyst",
    "2012 – 2014",
    "I designed scenarios for new features, maintained Selenium regression tests and investigated failures with developers.",
  ],
] as const;
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin",
  hour: "2-digit",
  minute: "2-digit",
});
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    >
      <path d="M2 14 14 2M4 2h10v10" />
    </svg>
  );
}
function Frankfurt() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="location">
      <svg
        width="19"
        height="19"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8.7" />
        <path
          d="M10 10v-5"
          strokeWidth="1.6"
          transform={`rotate(${Number(localTime.format(now).slice(0, 2)) * 30 + now.getUTCMinutes() / 2} 10 10)`}
        />
        <path d="M10 10V3" transform={`rotate(${now.getUTCMinutes() * 6} 10 10)`} />
      </svg>{" "}
      Frankfurt, Germany <time>{localTime.format(now)}</time>
    </span>
  );
}
const studies = [
  {
    id: "android",
    label: "Android testing at GLS",
    context: "GLS IT Services · Senior QA Engineer",
    title: "Which Android tests need a device?",
    lead: "A screen can show the wrong information even when the API returns the right data. To isolate that kind of defect, I want to control the response and test how the screen handles it. To check the handoff between the app and the service, I need both running together.",
    rows: [
      [
        "Component tests",
        "I built an Android framework with mock dependencies. With Robolectric, we can supply a specific response and check the screen on the JVM without setting up a device or waiting for the backend to reach a particular state.",
      ],
      [
        "End-to-end tests",
        "I kept Appium for journeys that cross those boundaries. A component test can pass against a mock even when the real service has changed its response.",
      ],
      [
        "Across squads",
        "I support ten QA engineers across three squads. In Espresso and Appium workshops, I help engineers choose where to test a feature and which dependencies the test needs.",
      ],
    ],
    result:
      "Rebalancing the suite between Robolectric and Appium reduced test execution time by 28%.",
    detail:
      "The Android framework covered 87% of the requirements in scope and saved six hours per regression cycle.",
  },
  {
    id: "devices",
    label: "Medical devices at HCL",
    context: "HCL Technologies · Senior Technical Lead",
    title: "Automating physical tests for infusion devices",
    lead: "Some checks required a physical interaction with the device. Even with the test logic automated, a run still needed a machine that was available and equipped to carry out that interaction.",
    rows: [
      [
        "Test framework",
        "I designed a shared Robot Framework platform for the teams writing infusion-device tests. It gave them a common way to define and run scenarios.",
      ],
      [
        "Physical interaction",
        "I introduced robotic arms to perform the physical steps in device tests. That let us exercise the hardware as part of an automated run.",
      ],
      [
        "Scheduling",
        "I built a scheduler that assigned runs to available test machines and added monitoring so the team could follow execution.",
      ],
    ],
    result:
      "I led and mentored more than 20 engineers and worked with client leadership on a multiyear automation roadmap.",
    detail: "",
  },
] as const;
function CaseStudies() {
  const [active, select] = useState(0);
  useEffect(() => {
    function sync() {
      const hash = location.hash.slice(1);
      if (hash === "release") {
        location.replace(base + "projects/karate-test-management/#release");
        return;
      }
      const index = studies.findIndex(({ id }) => id === hash);
      if (index >= 0 || hash === "principles") {
        select(Math.max(0, index));
        document.getElementById("principles")?.scrollIntoView();
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const item = studies[active]!;
  return (
    <section id="principles" aria-labelledby="case-heading">
      <div className="review">
        <aside>
          <h2 id="case-heading">Case studies</h2>
          <div role="group" aria-label="Choose a case study">
            {studies.map(({ label, id }, i) => (
              <button
                key={id}
                aria-pressed={i === active}
                onClick={() => {
                  location.hash = id;
                }}
              >
                {label}
                <span aria-hidden="true">{i === active ? "→" : ""}</span>
              </button>
            ))}
          </div>
        </aside>
        <article aria-live="polite">
          <small>{item.context}</small>
          <h3>{item.title}</h3>
          <p>{item.lead}</p>
          <p className="outcome">{item.result}</p>
          <dl>
            {item.rows.map(([heading, body]) => (
              <div key={heading}>
                <dt>{heading}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
          {item.detail && <p>{item.detail}</p>}
        </article>
      </div>
    </section>
  );
}
export function Portfolio() {
  const [menu, toggle] = useState(false);
  return (
    <>
      <a href="#content" className="skip">
        Skip to content
      </a>
      <header
        id="top"
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <a href="#top" className="mark" aria-label="Muthu Kumar, home">
          mk<span>.</span>
        </a>
        <Frankfurt />
        <nav id="links" className={menu ? "open" : ""} onClick={() => toggle(false)}>
          <a href="#principles">Case studies</a>
          <a href="#projects">Tools</a>
          <a href="#notes">Writing</a>
          <a href="#experience">Experience</a>
          <a href={base + "about/"}>About</a>
        </nav>
        <a href="#contact" className="mail" onClick={() => toggle(false)}>
          Get in touch{" "}
          <span>
            <Arrow />
          </span>
        </a>
        <button
          className="toggle"
          aria-controls="links"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </header>
      <main id="content">
        <section className="intro">
          <img
            src={base + "frankfurt.webp"}
            alt="Ink sketch of the Frankfurt skyline and the Eiserner Steg over the Main"
            fetchPriority="high"
          />
          <div className="bio">
            <h1>
              Muthu Kumar
              <br />
              Koodalingam
            </h1>
            <h2>Senior QA Engineer at GLS IT Services</h2>
            <p>
              I lead test strategy for seven logistics applications across three squads. Outside
              GLS, I build open-source tools for API testing and explore how engineers can review
              AI-generated changes.
            </p>
            <div className="social">
              <a href={github}>
                GitHub <Arrow />
              </a>
              <a href={linkedin}>
                LinkedIn <Arrow />
              </a>
              <a href="#principles">Case studies ↓</a>
            </div>
          </div>
        </section>
        <CaseStudies />
        <section id="projects" className="spread">
          <div>
            <h2>Developer tools</h2>
            <p>
              My open-source work focuses on what a test actually checks, how teams investigate
              failures and where AI-assisted changes need human review.
            </p>
          </div>
          <div>
            {projects.map(([name, topic, body, path]) => (
              <a
                className="project"
                key={name}
                href={path.startsWith("https") ? path : base + path}
              >
                <h3>
                  {name}
                  <span aria-hidden="true">
                    <Arrow />
                  </span>
                </h3>
                <p>{body}</p>
                <small>{topic}</small>
              </a>
            ))}
          </div>
        </section>
        <section className="spread" id="notes">
          <div>
            <h2>Field notes</h2>
            <a href={base + "blog/"}>All writing →</a>
          </div>
          <div>
            {notes.map(([title, path], i) => (
              <a key={path} className="note" href={base + "blog/" + path + "/"}>
                <time>{[22, 15, 11][i]} Sep 2026</time>
                <h3>{title}</h3>
              </a>
            ))}
          </div>
        </section>
        <section className="spread" id="experience">
          <div>
            <h2>Engineering experience</h2>
            <a href={base + "about/"}>More about me →</a>
          </div>
          <div>
            {experience.map(([org, role, years, description], i) => (
              <details key={org} open={i === 0}>
                <summary>
                  <h3>{org}</h3>
                  <span>
                    {role} · {years}
                  </span>
                </summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div>
          <h2>Get in touch</h2>
          <p>
            I’m interested in Principal QA and Test Automation Architect roles where I can work
            across teams and stay hands-on with mobile testing, CI pipelines and developer tools.
          </p>
          <a href={"mailto:" + email}>
            {email} <Arrow />
          </a>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
