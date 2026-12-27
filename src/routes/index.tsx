import { useState, useEffect } from "react";

const email = "k.muthukumar90@yahoo.in";
const base = import.meta.env.BASE_URL;
const linkedin = "https://www.linkedin.com/in/muthukumark12/";
const github = "https://github.com/mov2day";
const projects = [
  [
    "Karate Workbench",
    "VS Code extension · 8,500+ Open VSX downloads",
    "I built mutation testing into the extension to check whether handwritten and AI-generated tests detect defects. It changes response fields, values and collection sizes, then replays the original assertions. A surviving mutation tells the author exactly what to investigate.",
    "projects/karate-test-management/",
  ],
  [
    "QAControlTower",
    "Agent governance · Prototype",
    "I separated the agent that writes a change from the model that reviews it. The controller limits tool access and records command output and exit codes so a human can check the result independently.",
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
    "I define test strategy across seven logistics applications and support ten QA engineers. I run Espresso and Appium workshops, lead performance testing with k6 and built a Python and Grafana dashboard for live results. I also developed reusable GitHub Copilot skills for QA and piloted Playwright workflows in VS Code.",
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
const decisions = [
  {
    label: "Mobile architecture",
    context: "GLS IT Services · Android test strategy",
    title: "Moving checks off the device cut execution time by 28%.",
    lead: "I define test strategy for seven logistics applications across three squads. The most consequential Android decision was where to run each check. An end-to-end failure could mean a screen defect, a dependency problem or an issue with the device itself.",
    decision:
      "I moved component checks to Robolectric and kept Appium for journeys that need the integrated application.",
    rows: [
      [
        "Component boundary",
        "I built an Android framework with mock dependencies. A test can supply a specific service response and verify the screen’s behaviour without waiting for a shared backend to reproduce that state.",
      ],
      [
        "Residual risk",
        "A mock can reproduce an assumption that the real service no longer satisfies. I keep end-to-end coverage where the handoff between components is part of the risk.",
      ],
      [
        "Team adoption",
        "I support ten QA engineers and run workshops on Espresso and Appium. The question I ask when reviewing a new scenario is which dependency has to be real for the test to catch the defect.",
      ],
    ],
    more: "Rebalancing component and end-to-end coverage reduced test execution time by 28%. The Android framework covered 87% of requirements in scope and saved six hours per regression cycle. The 87% refers to requirements mapped to tests, not lines of code.",
    links: [["Career history", "#experience"]],
  },
  {
    label: "Release assurance",
    context: "Karate Workbench 2.5.0 · Release review",
    title: "Three expected failures. Two misleading reports.",
    lead: "I was evaluating whether engineers could trust the result shown by the installed VS Code extension. The critical risk was a run that appeared successful when the underlying evidence was incomplete.",
    decision:
      "I recommended proceeding within the verified Linux scope. The macOS and Windows checks supported a narrower claim about editor integration.",
    rows: [
      [
        "Failure detection",
        "Nine runs produced 594 scenario executions. I expected 591 to pass and three to fail deliberately. A green result for any of those three would have called the reporting path into question.",
      ],
      [
        "Evidence integrity",
        "I checked two cases that previously appeared green. A report with only 58 readable scenarios now showed partial results. A run with no fresh evidence showed an unverified result.",
      ],
      [
        "Platform limits",
        "The Linux checks exercised the CLI, Maven and Gradle with recording enabled and disabled. Windows and macOS passed installed-editor acceptance in CI. Full runtime parity still required equivalent tests on both platforms.",
      ],
    ],
    more: "I kept the scope of the final retest explicit. It covered the last outstanding fix and standard regression. Earlier fixes retained their own verification records from the builds on which they were tested.",
    links: [
      [
        "Review the revision",
        "https://github.com/mov2day/KaratePlugin/commit/134d054a799abea612ab43b6551aa2e1cfba11d9",
      ],
      ["CI results", "https://github.com/mov2day/KaratePlugin/actions/runs/51841168326"],
    ],
  },
  {
    label: "AI governance",
    context: "QAControlTower · Independent prototype",
    title: "Who can change what counts as a pass?",
    lead: "A coding agent with write access to the application and its tests can resolve a failure by fixing the code, weakening the assertion or skipping the test. The next run can exit successfully in all three cases.",
    decision:
      "I separated the authority to propose a change, execute it and accept the result. A human owns the final decision.",
    rows: [
      [
        "Tool access",
        "The agent proposes a plan. The controller enforces the approved tools and file boundaries. A request to change a file outside that scope can be refused even if the agent decides the edit would help.",
      ],
      [
        "Execution record",
        "The controller records the command output and exit code. A failed run goes to review. The agent cannot keep retrying and rewriting the test until it passes.",
      ],
      [
        "Independent review",
        "A second model reviews the implementation. The human reviewer can compare the original requirement with the diff and the complete execution record before accepting the change.",
      ],
    ],
    more: "Two models can share the same misunderstanding. For a business-critical rule, I’d keep the expected outcome under separate ownership and require explicit review whenever that expectation changes.",
    links: [["View the prototype", "https://github.com/mov2day/QAControlTower"]],
  },
] as const;
function Decisions() {
  const [active, select] = useState(0);
  useEffect(() => {
    function sync() {
      if (location.hash === "#release") {
        select(1);
        document.getElementById("principles")?.scrollIntoView();
      } else if (location.hash === "#principles") select(0);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const item = decisions[active]!;
  return (
    <section id="principles" aria-label="Engineering decisions">
      <div className="review">
        <aside>
          <h2>
            Engineering
            <br /> decisions
          </h2>
          <div role="group" aria-label="Choose a case study">
            {decisions.map(({ label }, i) => (
              <button key={label} aria-pressed={i === active} onClick={() => select(i)}>
                {label}
                <span aria-hidden="true">{i === active ? "→" : ""}</span>
              </button>
            ))}
          </div>
        </aside>
        <article aria-live="polite" key={active}>
          <small>{item.context}</small>
          <h3>{item.title}</h3>
          <p>{item.lead}</p>
          <blockquote>{item.decision}</blockquote>
          <dl>
            {item.rows.map(([heading, body]) => (
              <div key={heading}>
                <dt>{heading}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
          <p>{item.more}</p>
          <div className="refs">
            {item.links.map(([label, href]) => (
              <a href={href} key={href}>
                {label} <Arrow />
              </a>
            ))}
          </div>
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
              I define test strategy for seven logistics applications across three squads. I also
              build tools to verify AI-generated tests and govern what coding agents can change.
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
        <Decisions />
        <section id="projects" className="spread">
          <div>
            <h2>Developer tools</h2>
            <p>
              I build tools around gaps I’ve encountered in 14 years of quality engineering. A
              passing test can miss a defect. A successful command can conceal a weakened assertion.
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
            I’m interested in hands-on engineering roles where I can shape test architecture across
            teams, build developer tools and define how organisations verify AI-generated changes.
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
