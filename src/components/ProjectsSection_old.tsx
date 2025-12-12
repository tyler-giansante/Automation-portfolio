import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Workflow, Clock, Zap, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Multi-Channel Customer Onboarding",
    description: "Complete customer onboarding automation across CRM, billing, communication, and project management. Reduced onboarding time from 2 hours to 5 minutes with zero data entry errors.",
    category: "CRM Automation",
    platform: "n8n",
    technologies: ["n8n", "Salesforce", "Stripe", "Slack", "SendGrid"],
    metrics: {
      timeSaved: "40 hrs/week",
      stepsCount: 23,
      integrations: 8,
      errorReduction: "100%"
    },
    workflowNodes: [
      { id: 1, label: "Salesforce Webhook", type: "trigger" },
      { id: 2, label: "Validate Data", type: "function" },
      { id: 3, label: "Check Duplicate", type: "condition" },
      { id: 4, label: "Create Stripe Customer", type: "action" },
      { id: 5, label: "Generate Invoice", type: "action" },
      { id: 6, label: "Create Workspace", type: "action" },
      { id: 7, label: "Send Welcome Email", type: "action" },
      { id: 8, label: "Notify Team (Slack)", type: "action" },
    ],
    technical: `/* 23-Step Workflow Architecture
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Trigger: Salesforce Deal Won Webhook
  ↓
1. Validate Deal Data (custom validation)
2. Check for Duplicate Customer
   ├─ IF duplicate → Update existing
   └─ ELSE → Create new customer
3. Create Stripe Customer + Subscription
4. Generate Invoice (auto-charge)
5. Create Google Workspace Account
   ├─ Email: {firstname}.{lastname}@company.com
   └─ Add to org groups
6. Provision Project Management
   ├─ Create Asana project
   ├─ Assign team members
   └─ Set milestone dates
7. Create Notion Workspace
8. Send Welcome Email (SendGrid template)
9. Send Slack notification to sales team
10. Send SMS confirmation (Twilio)
11. Schedule onboarding call (Calendly)
12. Add to customer success queue
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Error Handling:
- Retry logic: 3 attempts, exponential backoff
- Rollback on critical failures
- Dead letter queue for manual review
- Slack alerts for workflow failures */`,
    github: "https://github.com",
    demo: "https://n8n.io",
    connected: true,
  },
  {
    id: 2,
    title: "Intelligent Lead Scoring Engine",
    description: "AI-powered lead qualification system with real-time scoring, enrichment, and intelligent routing. Increased conversion rates by 34% through better lead prioritization. Processes 5,000+ leads daily with automated distribution.",
    category: "Marketing Automation",
    technologies: ["Make.com", "OpenAI", "Clearbit", "Salesforce", "Slack"],
    technical: `/* 31-Step AI-Powered Workflow
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Triggers: Facebook Ads, LinkedIn, Website Forms
  ↓
1. Aggregate leads from multiple sources
2. Check for duplicates in CRM
3. Data enrichment via Clearbit API
   ├─ Company info, size, revenue
   ├─ Social profiles
   └─ Technology stack
4. Hunter.io email verification
5. ZoomInfo enrichment (B2B data)
6. AI Scoring Algorithm:
   ├─ GPT-4 sentiment analysis on form text
   ├─ Company size scoring (0-25 points)
   ├─ Budget indicator (0-25 points)
   ├─ Urgency detection (0-25 points)
   └─ Fit score from tech stack (0-25 points)
   
7. Route by score:
   ├─ 80-100: Hot → Senior Sales Rep
   ├─ 60-79: Warm → Junior Sales Rep
   ├─ 40-59: Nurture → Marketing automation
   └─ 0-39: Disqualify → Archive
   
8. Create/Update Salesforce lead
9. Assign to rep via round-robin
10. Send Slack notification with AI insights
11. Enroll in email sequence
12. Create follow-up task with SLA timer

Monitoring:
- Real-time scoring dashboard
- A/B testing for model optimization
- Audit logs for GDPR compliance */`,
    github: "https://github.com",
    demo: "https://make.com",
    connected: true,
  },
  {
    id: 3,
    title: "E-commerce Order Fulfillment Sync",
    description: "Real-time inventory synchronization across 5 sales channels with intelligent order routing. Eliminated overselling issues and reduced fulfillment errors by 92%. Processes 2,000+ orders daily with zero manual intervention.",
    category: "E-commerce",
    technologies: ["Zapier", "Shopify", "ShipStation", "Airtable", "Klaviyo"],
    technical: `/* 28-Step Multi-Channel Sync
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Triggers: Shopify, WooCommerce, Amazon Orders
  ↓
1. Webhook receives order event
2. Parse order data (items, quantity, shipping)
3. Check inventory across all warehouses
   ├─ Query central Airtable inventory DB
   ├─ Real-time availability check
   └─ Reserve stock (prevent overselling)
   
4. Intelligent routing logic:
   IF customer location = East Coast
     AND warehouse_east.stock > 0
     THEN route to warehouse_east
   ELSE IF warehouse_central.stock > 0
     THEN route to warehouse_central
   ELSE
     route to warehouse_west
     
5. Create fulfillment order in ShipStation
6. Update inventory in all systems:
   ├─ Shopify
   ├─ WooCommerce  
   ├─ Amazon Seller Central
   └─ Airtable master DB
   
7. Generate shipping label
8. Send confirmation email (Klaviyo)
9. Create tracking entry
10. Update customer in CRM
11. Trigger low-stock alert if qty < 10

Error Recovery:
- Inventory rollback on fulfillment failure
- Auto-create Zendesk ticket on errors
- Daily reconciliation reports */`,
    github: "https://github.com",
    demo: "https://zapier.com",
    connected: true,
  },
  {
    id: 4,
    title: "Financial Reporting Automation",
    description: "Automated month-end close process aggregating data from 12 financial systems. Reduced close time from 5 days to 6 hours with 99.8% accuracy. Generates compliance-ready reports with audit trails.",
    category: "Finance",
    technologies: ["n8n", "QuickBooks", "Xero", "Plaid", "Google Sheets"],
    technical: `/* 35-Step Financial ETL Pipeline
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Trigger: Scheduled (1st of month, 2 AM)
  ↓
1. Parallel data extraction:
   ├─ QuickBooks: P&L, Balance Sheet, Cash Flow
   ├─ Xero: Invoices, Bills, Bank Transactions
   ├─ Stripe: Revenue, Refunds, Fees
   ├─ PayPal: Transactions
   ├─ Bank APIs (Plaid): Account balances
   └─ AWS Cost Explorer: Infrastructure costs
   
2. Data validation & reconciliation:
   ├─ Check for missing transactions
   ├─ Verify balance sheet equation
   ├─ Flag variances > 1%
   └─ Cross-reference with previous month
   
3. Transform data to common schema
4. Load into Snowflake data warehouse
5. Run variance analysis
   IF variance > threshold:
     → Send alert to CFO
     → Create Jira ticket for investigation
     → Pause workflow until resolved
     
6. Generate reports:
   ├─ Executive Summary (PDF)
   ├─ Detailed P&L by department
   ├─ Cash flow forecast
   ├─ KPI dashboard data
   └─ Board presentation deck
   
7. Distribute reports:
   ├─ Email to executives
   ├─ Upload to Google Drive
   ├─ Post in Slack #finance channel
   └─ Update Tableau dashboards

Compliance:
- Encrypted data transmission
- Audit log with timestamps
- SOC 2 compliant storage */`,
    github: "https://github.com",
    demo: "https://n8n.io",
    connected: true,
  },
  {
    id: 5,
    title: "HR Employee Lifecycle Automation",
    description: "Complete employee journey automation from offer to offboarding. Improved employee satisfaction by 28% through consistent onboarding. Ensures 100% compliance with labor law requirements and IT security policies.",
    category: "HR",
    technologies: ["Zapier", "BambooHR", "Okta", "DocuSign", "Slack"],
    technical: `/* 26-Step Onboarding Workflow
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Trigger: Offer Accepted in BambooHR
  ↓
1. Send DocuSign offer letter
2. Wait for signature (webhook listener)
3. Create accounts:
   ├─ Okta user provisioning
   ├─ Google Workspace (email)
   ├─ Slack account
   ├─ GitHub/development tools
   └─ Role-based app access
   
4. IT Equipment requisition:
   IF role = "Engineering"
     → Order MacBook Pro + accessories
   ELSE IF role = "Sales"
     → Order laptop + mobile
   ELSE
     → Standard desktop setup
     
5. Benefits enrollment:
   ├─ Send Gusto onboarding link
   ├─ Health insurance forms
   ├─ 401k enrollment
   └─ Set reminder for completion
   
6. Manager notifications:
   ├─ Slack DM with checklist
   ├─ Schedule 1-on-1 meetings
   └─ Assign onboarding buddy
   
7. Day 1 preparation:
   ├─ Send welcome email
   ├─ Zoom meeting invite
   ├─ Confluence wiki access
   └─ Training module assignments
   
8. Compliance checks:
   ├─ I-9 verification
   ├─ Background check status
   ├─ NDA signature
   └─ Security training completion

Ongoing:
- Day 30/60/90 check-in surveys
- Manager feedback reminders
- Probation period tracking */`,
    github: "https://github.com",
    demo: "https://zapier.com",
    connected: true,
  },
  {
    id: 6,
    title: "Social Media Content Pipeline",
    description: "Multi-platform content distribution with AI-powered optimization. Increased social engagement by 41% and reduced publishing time by 67%. Manages 50+ posts daily across 6 platforms with automated scheduling.",
    category: "Marketing",
    technologies: ["Make.com", "OpenAI", "Buffer", "Canva", "Analytics"],
    technical: `/* 22-Step Content Distribution
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Trigger: New post in WordPress/Contentful
  ↓
1. Extract content:
   ├─ Title, body, images, tags
   ├─ Featured image URL
   └─ Publish date/time
   
2. AI Content Optimization:
   ├─ GPT-4: Generate platform-specific captions
   │   ├─ Twitter: 280 chars with hashtags
   │   ├─ LinkedIn: Professional tone, 1000 chars
   │   ├─ Instagram: Engaging + emojis
   │   └─ Facebook: Conversational
   ├─ Extract key topics for hashtags
   └─ Generate alt text for accessibility
   
3. Image optimization:
   ├─ Resize for each platform:
   │   ├─ Instagram: 1080x1080
   │   ├─ Twitter: 1200x675  
   │   ├─ LinkedIn: 1200x627
   │   └─ Facebook: 1200x630
   ├─ Add branded watermark (Canva API)
   └─ Compress for fast loading
   
4. Schedule posts:
   ├─ Analyze best posting times per platform
   ├─ Stagger timing (avoid simultaneous)
   └─ Buffer/Hootsuite API scheduling
   
5. Publish to platforms:
   ├─ Twitter API
   ├─ LinkedIn API  
   ├─ Facebook Graph API
   ├─ Instagram Graph API
   └─ Pinterest API
   
6. Monitoring & Engagement:
   ├─ Track likes, comments, shares
   ├─ Sentiment analysis on comments
   ├─ Auto-respond to common questions
   └─ Alert on high-engagement posts
   
7. Weekly analytics report:
   ├─ Aggregate metrics
   ├─ Best performing content
   └─ Optimization recommendations */`,
    github: "https://github.com",
    demo: "https://make.com",
    connected: true,
  },
];

const categories = ["All", "CRM Automation", "Marketing Automation", "E-commerce", "Finance", "HR", "Marketing"];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [showTechnical, setShowTechnical] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-xl overflow-hidden card-hover group"
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${project.connected ? "bg-primary" : "bg-muted-foreground"}`} />
            <span className="text-xs text-muted-foreground">
              {project.connected ? "Production" : "In Development"}
            </span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {project.category}
          </Badge>
        </div>
        
        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Technical Details Toggle */}
      <button
        onClick={() => setShowTechnical(!showTechnical)}
        className="w-full px-6 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground border-t border-border transition-colors"
      >
        <span className="flex items-center gap-2">
          <Workflow className="w-4 h-4" />
          Workflow Architecture
        </span>
        {showTechnical ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {/* Technical Code */}
      <motion.div
        initial={false}
        animate={{ height: showTechnical ? "auto" : 0 }}
        className="overflow-hidden"
      >
        <pre className="p-4 bg-code-bg text-xs font-mono text-muted-foreground overflow-x-auto">
          <code>{project.technical}</code>
        </pre>
      </motion.div>

      {/* Actions */}
      <div className="p-4 pt-0 flex gap-2">
        <Button 
          size="sm" 
          variant="outline" 
          className="flex-1 gap-2"
          onClick={() => window.open(project.github, '_blank')}
        >
          <Github className="w-4 h-4" />
          Code
        </Button>
        <Button 
          size="sm" 
          className="flex-1 gap-2"
          onClick={() => window.open(project.demo, '_blank')}
        >
          <ExternalLink className="w-4 h-4" />
          Live Demo
        </Button>
      </div>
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
    <section id="projects" className="relative py-32 bg-card/30">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// PROJECTS</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Automation <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Production-grade workflows saving thousands of hours through intelligent automation
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>


      </div>
    </section>
  );
};
