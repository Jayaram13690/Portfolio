import "./ProjectVisual.css";

/* Architecture visuals for projects without a screenshot.
   Drawn on a fixed 560x264 canvas so text stays legible at any size. */

const Node = ({ x, y, w, h = 38, label, sub, accent }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="9"
      className={accent ? "pv-node pv-node--accent" : "pv-node"}
    />
    <text
      x={x + w / 2}
      y={y + h / 2 + (sub ? -2 : 5)}
      textAnchor="middle"
      className="pv-label"
    >
      {label}
    </text>
    {sub && (
      <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="pv-sub">
        {sub}
      </text>
    )}
  </g>
);

const Defs = ({ id }) => (
  <defs>
    <marker
      id={`${id}-arrow`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
    >
      <path d="M1 1 9 5 1 9z" className="pv-arrow" />
    </marker>
  </defs>
);

const MultiAgent = () => (
  <svg
    viewBox="0 0 560 284"
    role="img"
    aria-label="Multi-agent architecture: a coordinator agent routes to employee, expense, policy, approval and receipt agents backed by DynamoDB, S3 and SES"
  >
    <Defs id="ma" />
    <path className="pv-line" d="M280 52V76M60 96V76H500V96M280 76V76" />
    <path className="pv-line pv-line--dash" d="M60 134V156H500V134M170 156V186M280 156V186M390 156V186" />
    <Node x={190} y={14} w={180} h={38} label="Coordinator Agent" accent />
    <Node x={12} y={96} w={96} label="Employee" />
    <Node x={122} y={96} w={96} label="Expense" />
    <Node x={232} y={96} w={96} label="Policy" />
    <Node x={342} y={96} w={96} label="Receipt" />
    <Node x={452} y={96} w={96} label="Approval" />
    <Node x={115} y={186} w={110} h={40} label="DynamoDB" />
    <Node x={225} y={186} w={110} h={40} label="Amazon S3" />
    <Node x={335} y={186} w={110} h={40} label="Amazon SES" />
    <text x="280" y="274" textAnchor="middle" className="pv-caption">
      Strands Agents SDK · Amazon Bedrock AgentCore
    </text>
  </svg>
);

const Workflow = () => (
  <svg
    viewBox="0 0 560 284"
    role="img"
    aria-label="Agent workflow: a Jira control epic feeds system, BRD and architecture context into an aggregator, then epic and story generation with automated quality gates, then Jira creation and PDF report"
  >
    <Defs id="wf" />
    <path
      className="pv-line"
      d="M280 48V62M90 76V62H470V76M90 114V130H470V114M280 130V146M280 180V193H91V206M359 224H390"
      markerEnd="url(#wf-arrow)"
    />
    <path
      className="pv-line pv-line--dash"
      d="M172 224H199"
      markerStart="url(#wf-arrow)"
      markerEnd="url(#wf-arrow)"
    />
    <Node x={190} y={10} w={180} h={38} label="Jira Control Epic" />
    <Node x={25} y={76} w={130} label="System Context" />
    <Node x={215} y={76} w={130} label="BRD Context" />
    <Node x={405} y={76} w={130} label="Architecture" />
    <Node x={210} y={146} w={140} h={34} label="Aggregator" />
    <Node x={12} y={206} w={160} h={40} label="Epic & Story Gen" accent />
    <Node x={201} y={206} w={158} h={40} label="Quality Gates" sub="threshold checks" />
    <Node x={390} y={206} w={158} h={40} label="Jira + PDF Report" accent />
    <text x="280" y="274" textAnchor="middle" className="pv-caption">
      Microsoft Agent Framework · Azure AI Foundry
    </text>
  </svg>
);

const ProjectVisual = ({ type }) => (
  <div className="project-visual">
    <div className="project-visual__grid" />
    {type === "workflow" ? <Workflow /> : <MultiAgent />}
  </div>
);

export default ProjectVisual;
