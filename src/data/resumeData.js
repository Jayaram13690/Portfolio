import moviesAppImg from "../assets/moviesapp.jpg";
import medicinalPlantsImg from "../assets/medicinal-plants-hero.jpg";
import driveGuardImg from "../assets/drive-guard.jpg";
import employeeManagementImg from "../assets/employee-management-system.jpg";

export const personalInfo = {
  name: "Jayaram",
  fullName: "Jayaram Bantumilli",
  phone: "+91 8179888471",
  email: "bjayaram189@gmail.com",
  tagline: "AI Engineer",
  roles: ["Agentic AI", "Multi-Agent Systems", "Azure & AWS", "Full Stack"],
  heroSubtitle:
    "I design and ship production-grade agentic AI systems: multi-agent workflows, tool-using LLM apps and cloud-native pipelines on Azure and AWS, backed by a solid full-stack and machine learning foundation.",
  aboutIntro:
    "I'm an AI Engineer and Computer Science graduate who builds agentic AI systems end to end: orchestrating multi-agent workflows with the Strands Agents SDK and Microsoft Agent Framework, deploying them on Amazon Bedrock AgentCore and Azure AI Foundry, and wrapping them in reliable APIs. My full-stack (React, Spring Boot) and machine learning background means I can take an idea from model to product.",
  socials: {
    linkedin: "https://www.linkedin.com/in/jayaram-bantumilli",
    github: "https://github.com/Jayaram13690/",
    leetcode: "https://leetcode.com/u/jayaram233/",
    hackerrank: "https://www.hackerrank.com/profile/20A91A0568",
  },
};

export const education = [
  {
    institution: "Aditya Engineering College",
    degree: "Bachelor of Technology",
    field: "Computer Science Engineering",
    gpa: "8.47",
    duration: "Aug 2020 — Jun 2024",
  },
];

export const internships = [
  {
    role: "Associate AI Engineer",
    company: "Tachyon Technologies",
    type: "Full-time · On-site",
    location: "Kokapet, Hyderabad",
    duration: "Nov 2026 — Present",
    current: true,
    highlights: [
      "Building agentic AI workflows and multi-agent systems on Microsoft Azure.",
      "Designing LLM-powered automation with tool calling, orchestration and quality-control loops.",
      "Delivering production-ready agents with Python, Azure AI services, Docker and CI/CD.",
    ],
  },
  {
    role: "AI/ML Intern – Software Engineer",
    company: "Tachyon Technologies",
    type: "Internship",
    location: "Hyderabad, Telangana",
    duration: "May 2026 — Nov 2026",
    highlights: [
      "Worked on AI/ML and software engineering tasks as part of the engineering team, ahead of converting to a full-time Associate AI Engineer.",
      "Built hands-on experience with agent frameworks and cloud AI services on Azure and AWS.",
    ],
  },
  {
    role: "Intern",
    company: "Process Point Technologies Corporation",
    type: "Internship · On-site",
    location: "India",
    duration: "Dec 2025 — Apr 2026",
    highlights: [
      "Applied Python and machine learning techniques on hands-on project work.",
    ],
  },
  {
    role: "Java Full Stack Developer",
    company: "ExcelR",
    duration: "Aug 2024 — Feb 2025",
    highlights: [
      "Gained hands-on experience in frontend technologies (HTML, CSS, JavaScript, React.js) and backend technologies (Java, Spring Boot, MySQL).",
      "Developed and deployed end-to-end web applications, integrating responsive user interfaces with backend services.",
      "Implemented CRUD operations and API integration with Spring Boot and MySQL, ensuring efficient data management.",
    ],
  },
  {
    role: "AI/ML Intern",
    company: "Technical Hub",
    duration: "Jun 2022 — Nov 2022",
    highlights: [
      "Supported the creation and refinement of machine learning models, resulting in a 15% increase in predictive performance.",
      "Worked with multidisciplinary teams to define data needs and optimized data gathering strategies.",
      "Actively engaged in project discussions, providing valuable input on AI strategies and presenting analytical results.",
    ],
  },
];

export const projects = [
  {
    title: "PDLC User Story Agent",
    subtitle: "Azure AI Foundry Hosted Agent",
    date: "Nov 2026",
    category: "Agentic AI",
    visual: "workflow",
    description:
      "An agentic workflow that automates the Product Development Life Cycle: it reads a Business Requirements Document from Confluence, generates epics and user stories with automated quality checks, and creates the Jira work items automatically. Built on Microsoft Agent Framework and hosted as an Azure AI Foundry Hosted Agent.",
    tech: [
      "Python",
      "Microsoft Agent Framework",
      "Azure AI Foundry",
      "Azure OpenAI",
      "MCP",
      "Jira",
      "Confluence",
      "Docker",
      "GitHub Actions",
    ],
    link: "https://github.com/Jayaram13690/pdlc-userstory-agent",
    highlights: [
      "Designed a Microsoft Agent Framework WorkflowBuilder graph with 6 executors and 11 edges covering context gathering, aggregation, epic/story generation and reporting.",
      "Added automated quality gates that check generated epics and stories against a configurable threshold before they reach Jira.",
      "Integrated Jira and Confluence through Model Context Protocol (MCP) tools exposed by a Foundry Toolbox, with guarded reads and bulk Jira creation.",
      "Hosted the workflow as an Azure AI Foundry Hosted Agent (Responses API) with Azure OpenAI, DefaultAzureCredential and Azure App Configuration.",
      "Added a run-scoped operation ledger to track Jira writes and recover from uncertain results without duplicating work items.",
      "Generates a PDF report plus a concise Jira comment and transitions the control story to Done on completion.",
      "Containerised with Docker, tested with pytest, linted with ruff and shipped through a GitHub Actions CI/CD pipeline.",
    ],
  },
  {
    title: "Enterprise AI Travel Expense Management",
    subtitle: "Multi-agent system on Amazon Bedrock AgentCore",
    date: "Jun 2026",
    category: "Agentic AI",
    visual: "multiagent",
    description:
      "A multi-agent AI system that automates the travel expense reimbursement lifecycle through natural-language conversation. A coordinator agent routes work to specialised employee, expense, policy, receipt and approval agents, with human-in-the-loop confirmation and AWS-backed storage.",
    tech: [
      "Python",
      "Strands Agents SDK",
      "Amazon Bedrock AgentCore",
      "DynamoDB",
      "Amazon S3",
      "Amazon SES",
      "Multi-Agent Patterns",
      "Human-in-the-Loop",
    ],
    link: "https://github.com/Jayaram13690/expense-management-ai",
    highlights: [
      "Built a multi-agent architecture with the Strands Agents SDK: a Coordinator Agent plus Employee, Expense, Policy, Receipt and Approval agents.",
      "Deployed on Amazon Bedrock AgentCore Runtime with session-based conversations and persisted conversation context.",
      "Implemented intent classification, routing and parallel execution for policy validation and reimbursement calculation.",
      "Added Human-in-the-Loop confirmation before claims are submitted, approved or rejected.",
      "Stored receipts in Amazon S3 (local path or URL upload) and claims in DynamoDB, with duplicate-claim detection.",
      "Automated approval/rejection workflows with email notifications via Amazon SES.",
    ],
  },
  {
    title: "Employee Management System",
    date: "Jan 2025",
    description:
      "A comprehensive full-stack application for managing employee records, leave requests, and attendance tracking. Built with React.js frontend and Spring Boot backend, featuring JWT-based authentication, role-based access control, and async email notifications.",
    tech: ["React.js", "Spring Boot", "Java 17", "JWT", "MySQL", "REST APIs"],
    image: employeeManagementImg,
    link: "https://github.com/Jayaram13690/Employee_Management_System",
    highlights: [
      "Implemented JWT-based authentication with secure refresh token mechanism (7-day tokens).",
      "Built role-based access control system for Employees, Managers, and Admins with granular permissions.",
      "Developed comprehensive leave management with approval workflows and balance auto-initialization.",
      "Created REST API with Swagger/OpenAPI documentation, pagination, filtering, and input validation.",
      "Integrated async email notifications with HTML templates for approvals and rejections.",
      "Optimized database performance with composite indexes on frequently queried fields.",
      "Implemented password hashing and strong validation with custom validator annotations.",
    ],
  },
  {
    title: "MoviesApp",
    date: "Dec 2024",
    description:
      "A dynamic frontend web application built with React.js to present an extensive movie collection. Users can add and manage their favorite movies with a fully responsive, user-friendly interface.",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    image: moviesAppImg,
    link: "https://github.com/Jayaram13690/MoviesApp",
    highlights: [
      "Designed and implemented a dynamic frontend using HTML, CSS, JavaScript, and React.js.",
      "Developed user-friendly features for adding and managing favorite movies.",
      "Integrated responsive design principles for optimal cross-device performance.",
    ],
  },
  {
    title: "Medicinal Plants Identification",
    subtitle: "Using MobileNet",
    date: "Mar 2024",
    description:
      "A web application leveraging MobileNet deep learning architecture for identifying medicinal plants from images, providing detailed information on their medicinal properties.",
    tech: ["Python", "MobileNet", "Deep Learning", "TensorFlow"],
    image: medicinalPlantsImg,
    link: "https://github.com/Jayaram13690/MedicinalPlantIdentification",
    highlights: [
      "Created a web application leveraging MobileNet for identifying medicinal plants.",
      "Utilized advanced deep learning techniques for precise image classification.",
      "Delivered detailed information on the medicinal properties of recognized plants.",
    ],
  },
  {
    title: "Drive Guard Alert System",
    date: "Nov 2022",
    description:
      "A drowsiness detection system that monitors a driver's eye status via webcam using OpenCV and a CNN model. Triggers an alarm when prolonged eye closure is detected to prevent accidents.",
    tech: ["Python", "OpenCV", "CNN", "TensorFlow", "Deep Learning"],
    image: driveGuardImg,
    link: "https://github.com/Jayaram13690/Drive_Guard_Alert_System",
    highlights: [
      "Built a real-time drowsiness detection pipeline using OpenCV for webcam-based eye tracking and face detection.",
      "Trained a Convolutional Neural Network (CNN) to classify eye states as 'Open' or 'Closed' with high accuracy.",
      "Implemented an automated alarm system that triggers upon detecting prolonged eye closure to enhance driver safety.",
      "Designed the system for easy integration into vehicles or other safety-critical applications.",
    ],
  },
];

/* Each skill: name, desc (what it is), topics (related areas).
   Skill names match project tech tags so "used in" links resolve. */
export const skills = [
  {
    category: "Generative AI",
    icon: "sparkles",
    featured: true,
    items: [
      {
        name: "LLM Architecture",
        desc: "How large language models are built: stacked Transformer blocks, attention, embeddings and next-token prediction.",
        topics: ["Transformers", "Self-attention", "Embeddings", "Tokenization", "Context window", "Mixture of Experts"],
      },
      {
        name: "Transformers",
        desc: "Neural network architecture based on self-attention, the foundation of nearly every modern LLM.",
        topics: ["Multi-head attention", "Positional encoding", "Encoder vs decoder", "Attention masks"],
      },
      {
        name: "Prompt Engineering",
        desc: "Designing instructions, examples and constraints so a model behaves predictably for a given task.",
        topics: ["System prompts", "Few-shot examples", "Chain-of-thought", "Prompt versioning"],
      },
      {
        name: "Structured Outputs",
        desc: "Constraining model responses to a schema (JSON, Pydantic) so downstream code can parse them safely.",
        topics: ["JSON schema", "Pydantic models", "Validation & retries"],
      },
      {
        name: "RAG",
        desc: "Retrieval-Augmented Generation: fetch relevant documents at query time and ground the answer in them.",
        topics: ["Chunking", "Embeddings", "Vector search", "Reranking", "Hybrid search", "GraphRAG"],
      },
      {
        name: "Evaluation & Guardrails",
        desc: "Measuring answer quality and enforcing safety and policy checks on inputs and outputs.",
        topics: ["Regression evals", "Hallucination checks", "Content filters", "PII redaction"],
      },
    ],
  },
  {
    category: "Agentic AI",
    icon: "agent",
    featured: true,
    items: [
      {
        name: "ReAct Loops",
        desc: "Reason, Act, Observe: the model plans a step, calls a tool, reads the result and repeats until the task is done.",
        topics: ["Reasoning traces", "Observations", "Stop conditions", "Step budgets"],
      },
      {
        name: "Agent Harness",
        desc: "The runtime around the model that runs the loop: tool dispatch, retries, timeouts, state and tracing.",
        topics: ["Loop control", "Retries & timeouts", "Tracing", "Sandboxed execution"],
      },
      {
        name: "Tool Calling",
        desc: "The model picks a function and typed arguments; your code executes it and returns the result to the model.",
        topics: ["JSON schema tools", "Parallel tool calls", "Tool design", "Error handling"],
      },
      {
        name: "MCP",
        desc: "Model Context Protocol: an open standard that connects agents to external tools, resources and prompts through MCP servers.",
        topics: ["MCP servers", "MCP clients", "Tools / Resources / Prompts", "stdio & HTTP transports"],
      },
      {
        name: "Memory Management",
        desc: "Keeping useful state across turns: short-term conversation memory plus long-term stored facts.",
        topics: ["Short-term memory", "Long-term memory", "Summarisation", "Session state"],
      },
      {
        name: "Context Management",
        desc: "Deciding what enters the context window: trimming, summarising, retrieving and ordering information.",
        topics: ["Context window", "Compaction", "Token budgets", "Prompt caching"],
      },
      {
        name: "Multi-Agent Patterns",
        desc: "Coordinating several specialised agents so each handles one part of a larger task.",
        topics: ["Orchestrator–worker", "Sequential pipelines", "Parallel fan-out", "Handoffs", "Graph workflows"],
      },
      {
        name: "Human-in-the-Loop",
        desc: "Pausing an agent for human approval before it takes a risky or irreversible action.",
        topics: ["Approval gates", "Confirmation prompts", "Audit trail"],
      },
    ],
  },
  {
    category: "Agent Frameworks",
    icon: "network",
    featured: true,
    items: [
      {
        name: "Strands Agents SDK",
        desc: "AWS's open-source, model-driven SDK: define a model, tools and a prompt, and the SDK runs the agent loop.",
        topics: ["@tool decorator", "Agents-as-tools", "Swarm & Graph multi-agent", "Hooks", "MCP tools", "Bedrock & model providers"],
      },
      {
        name: "Microsoft Agent Framework",
        desc: "Microsoft's framework for building agents and graph-based workflows in Python and .NET.",
        topics: ["WorkflowBuilder", "Executors & edges", "Agents & tools", "MCP tools", "Responses hosting"],
      },
      {
        name: "Amazon Bedrock AgentCore",
        desc: "AWS's managed platform for running agents in production with session isolation and built-in services.",
        topics: ["Runtime", "Memory", "Gateway", "Identity", "Observability"],
      },
    ],
  },
  {
    category: "AWS",
    icon: "cloud",
    featured: true,
    items: [
      {
        name: "Amazon Bedrock",
        desc: "Managed access to foundation models from several providers through a single API.",
        topics: ["Converse API", "Model invocation", "Model choice"],
      },
      {
        name: "Bedrock Agents",
        desc: "Managed agents that plan steps and call your APIs through action groups.",
        topics: ["Action groups", "Orchestration", "Function calling"],
      },
      {
        name: "Bedrock Knowledge Bases",
        desc: "Managed RAG: ingests documents from S3, chunks and embeds them, and retrieves them at query time.",
        topics: ["Ingestion", "Vector store", "Retrieval", "Citations"],
      },
      {
        name: "Bedrock Guardrails",
        desc: "Configurable content, topic and PII filters applied to model inputs and outputs.",
        topics: ["Content filters", "Denied topics", "PII masking"],
      },
      {
        name: "Amazon OpenSearch",
        desc: "Managed search and vector engine for keyword, semantic and hybrid retrieval.",
        topics: ["k-NN vector search", "Index mappings", "Hybrid search"],
      },
      {
        name: "AWS Lambda",
        desc: "Serverless functions that run on events and bill per invocation.",
        topics: ["Event triggers", "Cold starts", "Layers", "IAM roles"],
      },
      {
        name: "Amazon ECS",
        desc: "Container orchestration service that runs Docker workloads on EC2 or Fargate.",
        topics: ["Task definitions", "Services", "Fargate", "Load balancing"],
      },
      {
        name: "Amazon EC2",
        desc: "Resizable virtual servers for general compute workloads.",
        topics: ["Instance types", "Auto Scaling", "Security groups"],
      },
      {
        name: "Amazon ECR",
        desc: "Private registry for Docker images, integrated with ECS and Lambda.",
        topics: ["Image scanning", "Lifecycle policies", "Image tags"],
      },
      {
        name: "API Gateway",
        desc: "Managed front door for REST, HTTP and WebSocket APIs, with auth, throttling and routing.",
        topics: ["Usage plans", "Authorisers", "Throttling"],
      },
      {
        name: "CloudFront",
        desc: "Global CDN that caches content and accelerates APIs at edge locations.",
        topics: ["Edge caching", "Origins", "TLS termination"],
      },
      {
        name: "Amazon S3",
        desc: "Object storage for documents, receipts, artifacts and data lakes.",
        topics: ["Presigned URLs", "Lifecycle rules", "Versioning", "Encryption"],
      },
      {
        name: "DynamoDB",
        desc: "Serverless key-value and document database with single-digit-millisecond latency.",
        topics: ["Partition keys", "Global secondary indexes", "TTL", "Single-table design"],
      },
      {
        name: "SSM Parameter Store",
        desc: "Secure storage for configuration and secrets, read by applications at runtime.",
        topics: ["SecureString", "Parameter hierarchies", "IAM access"],
      },
      {
        name: "Amazon SES",
        desc: "Scalable email service for transactional and notification emails.",
        topics: ["Templates", "Bounce handling", "Sending identities"],
      },
      {
        name: "Amazon SNS",
        desc: "Pub/sub messaging that fans out notifications to many subscribers.",
        topics: ["Topics", "Subscriptions", "Fan-out to queues"],
      },
    ],
  },
  {
    category: "Azure",
    icon: "cloud",
    featured: true,
    items: [
      {
        name: "Azure AI Foundry",
        desc: "Platform to build, deploy and govern AI applications and agents, including Hosted Agents.",
        topics: ["Hosted Agents", "Model catalogue", "Toolbox (MCP)", "Evaluations"],
      },
      {
        name: "Azure OpenAI",
        desc: "Enterprise access to OpenAI models with Azure security, networking, quotas and private endpoints.",
        topics: ["Deployments", "Chat completions", "Content filtering", "Private endpoints"],
      },
      {
        name: "Azure AI Search",
        desc: "Managed search with vector, keyword and hybrid retrieval for RAG applications.",
        topics: ["Vector search", "Semantic ranker", "Indexers"],
      },
      {
        name: "Azure Blob Storage",
        desc: "Object storage for unstructured data such as documents, images and files.",
        topics: ["Access tiers", "SAS tokens", "Lifecycle management"],
      },
      {
        name: "Azure Cosmos DB",
        desc: "Globally distributed, multi-model NoSQL database with low-latency reads and writes.",
        topics: ["Partition keys", "Consistency levels", "Change feed"],
      },
      {
        name: "Azure Functions",
        desc: "Event-driven serverless compute for APIs, queues and scheduled jobs.",
        topics: ["Triggers & bindings", "Consumption plan", "Durable functions"],
      },
      {
        name: "Azure Container Registry",
        desc: "Private registry for container images, used by AKS, App Service and Foundry.",
        topics: ["ACR Tasks", "Image replication", "Repository scoping"],
      },
      {
        name: "Azure API Management",
        desc: "Gateway for publishing, securing, throttling and monitoring APIs.",
        topics: ["Policies", "Subscriptions & keys", "Rate limiting"],
      },
      {
        name: "Managed Identity",
        desc: "Azure-issued identity for services, so apps reach resources without storing secrets.",
        topics: ["DefaultAzureCredential", "RBAC roles", "Federated identity"],
      },
      {
        name: "Azure App Configuration",
        desc: "Central store for application settings and feature flags.",
        topics: ["Key-value settings", "Feature flags", "Configuration refresh"],
      },
    ],
  },
  {
    category: "Backend & APIs",
    icon: "server",
    items: [
      {
        name: "FastAPI",
        desc: "Async Python web framework with automatic OpenAPI docs and Pydantic validation.",
        topics: ["Pydantic models", "Dependency injection", "Async endpoints", "Uvicorn", "OpenAPI / Swagger"],
      },
      {
        name: "Spring Boot",
        desc: "Java framework for production REST services with auto-configuration and embedded servers.",
        topics: ["Spring Data JPA", "Spring Security", "Bean validation", "Actuator"],
      },
      {
        name: "REST APIs",
        desc: "Resource-based HTTP APIs that use standard methods, status codes and JSON.",
        topics: ["Pagination", "Filtering", "Versioning", "Idempotency"],
      },
      {
        name: "JWT",
        desc: "Signed tokens for stateless authentication, typically with short-lived access and longer refresh tokens.",
        topics: ["Access & refresh tokens", "Role-based access", "Token expiry"],
      },
    ],
  },
  {
    category: "Data & Graph",
    icon: "graph",
    items: [
      {
        name: "Neo4j",
        desc: "Graph database that stores nodes and relationships and is queried with Cypher.",
        topics: ["Cypher", "Nodes & relationships", "Indexes", "Graph modelling"],
      },
      {
        name: "Knowledge Graphs",
        desc: "Entities and typed relationships that give LLM applications structured, traceable facts.",
        topics: ["Entity extraction", "Ontologies", "GraphRAG"],
      },
      {
        name: "Cypher",
        desc: "Declarative query language for matching patterns in a graph.",
        topics: ["MATCH", "MERGE", "Parameterised queries"],
      },
      {
        name: "MySQL",
        desc: "Relational database for transactional data, queried with SQL.",
        topics: ["Indexes", "Composite indexes", "DDL & DML", "Joins"],
      },
    ],
  },
  {
    category: "Frontend & Mobile",
    icon: "layout",
    items: [
      {
        name: "React.js",
        desc: "Component-based library for building interactive user interfaces.",
        topics: ["Hooks", "Context", "React Router", "Framer Motion", "Vite"],
      },
      {
        name: "Tailwind CSS",
        desc: "Utility-first CSS framework for fast, consistent and responsive styling.",
        topics: ["Utility classes", "Responsive design", "Design tokens"],
      },
      {
        name: "React Native",
        desc: "Build native iOS and Android apps using React components.",
        topics: ["Native components", "Navigation", "Platform APIs"],
      },
      {
        name: "Expo",
        desc: "Toolchain for React Native with fast development builds and device APIs.",
        topics: ["Expo Router", "Development builds", "Device APIs"],
      },
    ],
  },
  {
    category: "DevOps & Quality",
    icon: "terminal",
    items: [
      {
        name: "Docker",
        desc: "Packages an application and its dependencies into containers for consistent deployment.",
        topics: ["Dockerfiles", "Multi-stage builds", "Images & registries"],
      },
      {
        name: "GitHub Actions",
        desc: "CI/CD workflows triggered by repository events such as pushes and pull requests.",
        topics: ["Workflows", "Secrets", "Deployment pipelines"],
      },
    ],
  },
  {
    category: "Languages",
    icon: "code",
    items: [
      {
        name: "Python",
        desc: "Primary language for AI, backend services and automation.",
        topics: ["Type hints", "asyncio", "Packaging", "Pydantic"],
      },
      {
        name: "Java",
        desc: "Object-oriented language for enterprise backends, used with Spring Boot.",
        topics: ["OOP", "Collections", "Streams", "Spring"],
      },
      {
        name: "JavaScript",
        desc: "Language of the web, used for interactive front-end applications.",
        topics: ["ES modules", "Async / await", "DOM"],
      },
      {
        name: "C++",
        desc: "Systems language for performance-critical and object-oriented programs.",
        topics: ["OOP", "STL", "Memory management"],
      },
    ],
  },
  {
    category: "Machine Learning",
    icon: "brain",
    items: [
      {
        name: "TensorFlow",
        desc: "Framework for building and training neural networks, with Keras for high-level model definition.",
        topics: ["Keras", "Training loops", "Model export"],
      },
      {
        name: "CNN",
        desc: "Convolutional neural networks that learn spatial features, the standard approach for image classification.",
        topics: ["Convolution & pooling", "Transfer learning", "Image classification"],
      },
      {
        name: "MobileNet",
        desc: "Lightweight CNN architecture designed for fast inference on mobile and edge devices.",
        topics: ["Depthwise separable convolutions", "Transfer learning"],
      },
      {
        name: "OpenCV",
        desc: "Library for real-time image and video processing and computer vision.",
        topics: ["Face & eye detection", "Video capture", "Image preprocessing"],
      },
      {
        name: "Supervised Learning",
        desc: "Training models on labelled examples for classification and regression.",
        topics: ["Train / test split", "Metrics", "Overfitting"],
      },
      {
        name: "NumPy & pandas",
        desc: "Core Python libraries for numerical arrays and tabular data wrangling.",
        topics: ["Arrays & broadcasting", "DataFrames", "Data cleaning"],
      },
    ],
  },
];

export const certificates = [
  {
    title: "Neo4j Fundamentals",
    issuer: "Neo4j GraphAcademy",
  },
  {
    title: "Programming Essentials in C++",
    issuer: "CISCO",
  },
  {
    title: "Programming Essentials in Python",
    issuer: "CISCO",
  },
  {
    title: "Java Foundation Certificate",
    issuer: "Oracle",
  },
  {
    title: "Python Certificate",
    issuer: "HackerRank",
  },
];
