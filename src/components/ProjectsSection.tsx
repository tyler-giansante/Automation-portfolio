import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Workflow, Clock, Zap, TrendingUp, Users, ArrowRightLeft, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Multi-Channel Customer Onboarding",
    description: "Complete customer onboarding automation orchestrating CRM, billing, communication, and project management systems.",
    category: "CRM Automation",
    platform: "n8n",
    platformColor: "bg-orange-500/10 text-orange-500",
    technologies: ["Salesforce", "Stripe", "Slack", "SendGrid", "Google Workspace"],
    metrics: {
      timeSaved: "40 hrs/week",
      steps: 23,
      integrations: 8,
      improvement: "95% faster"
    },
    workflowDiagram: `
┌─────────────┐
│  Salesforce │ ◄── Deal Won Trigger
│   Webhook   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Validate   │
│  Deal Data  │
└──────┬──────┘
       │
       ▼
    ╔══════╗
    ║ Dup? ║
    ╚══╤═══╝
  Yes │ No
  ┌───┴────┐
  │        │
  ▼        ▼
Update   Create
Existing  New
  │        │
  └───┬────┘
      │
      ▼
┌─────────────┐
│   Create    │
│   Stripe    │
│  Customer   │
└──────┬──────┘
       │
       ├─────────► Generate Invoice
       │
       ├─────────► Create G Suite Account
       │
       ├─────────► Setup Asana Project
       │
       ├─────────► Create Notion Space
       │
       ├─────────► Send Welcome Email
       │
       └─────────► Notify Team (Slack)
`,
    impact: "Reduced onboarding from 2 hours to 5 minutes with zero manual data entry"
  },
  {
    id: 2,
    title: "AI-Powered Lead Scoring Engine",
    description: "Intelligent lead qualification with GPT-4 sentiment analysis, multi-source enrichment, and smart routing based on real-time scoring.",
    category: "Marketing Automation",
    platform: "Make.com",
    platformColor: "bg-purple-500/10 text-purple-500",
    technologies: ["OpenAI GPT-4", "Clearbit", "Hunter.io", "Salesforce", "Slack"],
    metrics: {
      timeSaved: "60 hrs/week",
      steps: 31,
      integrations: 12,
      improvement: "+34% conversion"
    },
    workflowDiagram: `
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Facebook │  │ LinkedIn │  │  Website │
│   Ads    │  │  Forms   │  │  Forms   │
└─────┬────┘  └─────┬────┘  └─────┬────┘
      │             │             │
      └──────┬──────┴──────┬──────┘
             │             │
             ▼             ▼
       ┌─────────────────────┐
       │  Aggregate & Dedupe │
       └──────────┬──────────┘
                  │
                  ▼
       ┌─────────────────────┐
       │   Data Enrichment   │
       │  (Clearbit + Hunter)│
       └──────────┬──────────┘
                  │
                  ▼
       ┌─────────────────────┐
       │   GPT-4 Analysis    │
       │  - Sentiment        │
       │  - Intent detection │
       │  - Urgency score    │
       └──────────┬──────────┘
                  │
                  ▼
       ┌─────────────────────┐
       │  Calculate Score    │
       │    (0-100 pts)      │
       └──────────┬──────────┘
                  │
        ╔═════════╩═════════╗
        ║   Route by Score  ║
        ╚═══╤═══════════╤═══╝
            │           │
    80-100  │  60-79    │  40-59    │  0-39
   ┌────────┼───────────┼───────────┼──────┐
   ▼        ▼           ▼           ▼      ▼
 Senior   Junior    Marketing   Archive
  Sales    Sales    Nurture
   Rep      Rep     Campaign
`,
    impact: "5,000+ leads processed daily with 34% increase in conversion rates"
  },
  {
    id: 3,
    title: "E-commerce Multi-Channel Sync",
    description: "Real-time inventory synchronization across 5 sales channels with intelligent order routing and automated fulfillment coordination.",
    category: "E-commerce",
    platform: "Zapier",
    platformColor: "bg-blue-500/10 text-blue-500",
    technologies: ["Shopify", "WooCommerce", "Amazon", "ShipStation", "Airtable"],
    metrics: {
      timeSaved: "80 hrs/week",
      steps: 28,
      integrations: 10,
      improvement: "92% fewer errors"
    },
    workflowDiagram: `
┌─────────┐ ┌────────────┐ ┌────────┐
│ Shopify │ │ WooCommerce│ │ Amazon │
└────┬────┘ └──────┬─────┘ └───┬────┘
     │             │            │
     └──────┬──────┴─────┬──────┘
            │            │
            ▼            ▼
    ┌────────────────────────┐
    │   Order Aggregation    │
    │   Parse & Normalize    │
    └───────────┬────────────┘
                │
                ▼
    ┌────────────────────────┐
    │  Check Inventory (All) │
    │  - Airtable Master DB  │
    │  - Reserve Stock       │
    └───────────┬────────────┘
                │
                ▼
         ╔══════════════╗
         ║ Route Order  ║
         ╚══════╤═══════╝
                │
   ┌────────────┼────────────┐
   │            │            │
Warehouse A  Warehouse B  Warehouse C
   │            │            │
   └────────────┼────────────┘
                │
                ▼
    ┌────────────────────────┐
    │   Create Fulfillment   │
    │     (ShipStation)      │
    └───────────┬────────────┘
                │
                ├─► Update inventory (all channels)
                ├─► Generate shipping label
                ├─► Send confirmation email
                └─► Create tracking entry
`,
    impact: "2,000+ orders daily, eliminated overselling, 92% error reduction"
  },
  {
    id: 4,
    title: "Financial Reporting Automation",
    description: "Automated month-end close aggregating data from 12 financial systems with reconciliation, variance analysis, and compliance reporting.",
    category: "Finance",
    platform: "n8n",
    platformColor: "bg-orange-500/10 text-orange-500",
    technologies: ["QuickBooks", "Xero", "Plaid", "Snowflake", "Google Sheets"],
    metrics: {
      timeSaved: "120 hrs/month",
      steps: 35,
      integrations: 12,
      improvement: "5 days → 6 hours"
    },
    workflowDiagram: `
          ┌─────────────┐
          │  Scheduled  │
          │  Trigger    │
          │ (Monthly)   │
          └──────┬──────┘
                 │
                 ▼
    ┌────────────────────────┐
    │  Parallel Data Extract │
    └────────┬───────────────┘
             │
    ┌────────┼────────┬─────────┬─────────┐
    │        │        │         │         │
    ▼        ▼        ▼         ▼         ▼
QuickBooks Xero  Stripe   PayPal  Banks(Plaid)
    │        │        │         │         │
    └────────┼────────┴─────────┴─────────┘
             │
             ▼
    ┌────────────────────────┐
    │   Data Validation      │
    │   - Check missing data │
    │   - Verify balances    │
    └────────┬───────────────┘
             │
             ▼
      ╔══════════════╗
      ║  Variance?   ║
      ╚══════╤═══════╝
         Yes │ No
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
Alert CFO        Continue
Create Ticket    Processing
Wait Approval         │
    │                 │
    └────────┬────────┘
             │
             ▼
    ┌────────────────────────┐
    │  Transform & Load      │
    │  (Snowflake warehouse) │
    └────────┬───────────────┘
             │
             ├─► Generate P&L Reports
             ├─► Cash Flow Analysis
             ├─► KPI Dashboard Update
             └─► Distribute to stakeholders
`,
    impact: "Month-end close reduced from 5 days to 6 hours with 99.8% accuracy"
  },
  {
    id: 5,
    title: "HR Employee Lifecycle",
    description: "End-to-end employee journey automation from offer acceptance through offboarding with compliance tracking and IT provisioning.",
    category: "HR",
    platform: "Zapier",
    platformColor: "bg-blue-500/10 text-blue-500",
    technologies: ["BambooHR", "Okta", "Google Workspace", "DocuSign", "Slack"],
    metrics: {
      timeSaved: "50 hrs/week",
      steps: 26,
      integrations: 9,
      improvement: "+28% satisfaction"
    },
    workflowDiagram: `
┌──────────────┐
│ BambooHR     │
│ Offer        │
│ Accepted     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  DocuSign    │
│  Send Offer  │
│  Letter      │
└──────┬───────┘
       │
       ▼ (Wait for signature)
       │
┌──────┴───────┐
│              │
▼              ▼
IT Setup    Benefits
│              │
├─ Okta       ├─ Gusto
├─ G Suite    ├─ Health Ins
├─ Slack      ├─ 401k
├─ GitHub     └─ Forms
└─ Hardware
   │
   ▼
╔══════════════╗
║  Role Type?  ║
╚══════╤═══════╝
       │
┌──────┼──────┬──────┐
│      │      │      │
Eng   Sales  Ops  Admin
│      │      │      │
Mac   Laptop Desk  Std
Pro   +Mobile Kit  Setup
│      │      │      │
└──────┴──────┴──────┘
       │
       ▼
┌──────────────┐
│   Notify     │
│   Manager    │
│ (Slack DM)   │
└──────┬───────┘
       │
       ├─► Schedule onboarding meetings
       ├─► Assign onboarding buddy
       ├─► Send welcome email
       └─► Create training tasks
`,
    impact: "100% compliance rate, 28% improvement in employee satisfaction scores"
  },
  {
    id: 6,
    title: "Social Media Content Pipeline",
    description: "AI-powered multi-platform content distribution with intelligent scheduling, image optimization, and engagement monitoring.",
    category: "Marketing",
    platform: "Make.com",
    platformColor: "bg-purple-500/10 text-purple-500",
    technologies: ["OpenAI", "Buffer", "Canva", "Twitter API", "Instagram API"],
    metrics: {
      timeSaved: "35 hrs/week",
      steps: 22,
      integrations: 8,
      improvement: "+41% engagement"
    },
    workflowDiagram: `
┌──────────────┐
│ WordPress/   │
│ Contentful   │
│ New Post     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Extract     │
│  Content     │
└──────┬───────┘
       │
       ▼
┌──────────────────────────┐
│   GPT-4 Optimization     │
│ ┌──────────────────────┐ │
│ │ Twitter (280 chars)  │ │
│ │ LinkedIn (1000 pro)  │ │
│ │ Instagram (emojis)   │ │
│ │ Facebook (casual)    │ │
│ └──────────────────────┘ │
└────────────┬─────────────┘
             │
             ▼
┌────────────────────────┐
│  Image Optimization    │
│  (Canva API)           │
├────────────────────────┤
│ Instagram: 1080x1080   │
│ Twitter:   1200x675    │
│ LinkedIn:  1200x627    │
│ Facebook:  1200x630    │
└────────────┬───────────┘
             │
             ▼
┌────────────────────────┐
│  Smart Scheduling      │
│  - Best time analysis  │
│  - Stagger platforms   │
└────────────┬───────────┘
             │
    ┌────────┼────────┬────────┐
    │        │        │        │
    ▼        ▼        ▼        ▼
Twitter  LinkedIn  Insta  Facebook
    │        │        │        │
    └────────┼────────┴────────┘
             │
             ▼
    ┌────────────────────┐
    │  Monitor Engagement│
    │  - Track metrics   │
    │  - Sentiment score │
    │  - Auto-respond    │
    └────────────────────┘
`,
    impact: "50+ posts daily across 6 platforms, 41% increase in engagement"
  }
];

const categories = ["All", "CRM Automation", "Marketing Automation", "E-commerce", "Finance", "HR", "Marketing"];

const WorkflowVisual = ({ diagram }: { diagram: string }) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 rounded-lg" />
      <pre className="relative p-6 bg-code-bg/50 backdrop-blur-sm rounded-lg text-xs leading-relaxed font-mono text-muted-foreground overflow-x-auto border border-primary/10">
        {diagram}
      </pre>
    </div>
  );
};

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      {/* Compact View */}
      <div 
        className="glass rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Header */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Workflow className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <Badge variant="secondary" className={`text-xs mt-1 ${project.platformColor}`}>
                  {project.platform}
                </Badge>
              </div>
            </div>
            <Badge variant="outline" className="text-xs">
              {project.category}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-green-500" />
              <span className="text-muted-foreground">Saved:</span>
              <span className="font-semibold">{project.metrics.timeSaved}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <span className="text-muted-foreground">Impact:</span>
              <span className="font-semibold">{project.metrics.improvement}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-muted-foreground">Steps:</span>
              <span className="font-semibold">{project.metrics.steps}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ArrowRightLeft className="w-4 h-4 text-purple-500" />
              <span className="text-muted-foreground">Apps:</span>
              <span className="font-semibold">{project.metrics.integrations}</span>
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Expand Button */}
          <div className="flex items-center justify-center text-sm text-primary gap-2 pt-2 border-t border-border/50">
            <Workflow className="w-4 h-4" />
            <span>Click to view workflow diagram</span>
            <ArrowRightLeft className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Expanded View - Workflow Diagram */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="mt-4 glass rounded-2xl p-6 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <h4 className="font-semibold">Workflow Architecture</h4>
          </div>
          
          <WorkflowVisual diagram={project.workflowDiagram} />
          
          <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
            <div className="flex items-start gap-2">
              <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm mb-1">Business Impact</div>
                <div className="text-sm text-muted-foreground">{project.impact}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-32">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute inset-0 db-grid opacity-20" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// WORKFLOW SHOWCASE</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Production <span className="gradient-text">Automations</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Real-world workflows with visual diagrams showing architecture, data flow, and business impact
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Workflow, label: "Total Workflows", value: "6" },
            { icon: Clock, label: "Hours Saved/Week", value: "385+" },
            { icon: Users, label: "Total Integrations", value: "50+" },
            { icon: Zap, label: "Automation Steps", value: "165+" }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass rounded-xl p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
