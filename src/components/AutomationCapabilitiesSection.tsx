import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Plug, Zap, Shield, Database, Cpu, Activity, Globe, Bot } from "lucide-react";

export const AutomationCapabilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const capabilities = [
    {
      icon: Plug,
      title: "Multi-Platform Integration",
      description: "Seamless connection of 50+ business applications with custom connector development for proprietary systems and legacy APIs.",
      features: ["50+ app connectors", "Custom API integration", "OAuth 2.0 flows", "Webhook orchestration"]
    },
    {
      icon: Zap,
      title: "Real-Time Event Processing",
      description: "Event-driven architecture with webhook receivers and instant triggers. Sub-second response times for critical business workflows.",
      features: ["Webhook receivers", "Instant triggers", "<1s response time", "Stream processing"]
    },
    {
      icon: Shield,
      title: "Advanced Error Handling",
      description: "Production-grade reliability with comprehensive retry logic, circuit breakers, and automated alerting for workflow failures.",
      features: ["Exponential backoff", "Circuit breakers", "Dead letter queues", "24/7 monitoring"]
    },
    {
      icon: Bot,
      title: "AI-Powered Automation",
      description: "Intelligent workflows with OpenAI GPT-4 integration for natural language processing, sentiment analysis, and predictive analytics.",
      features: ["NLP integration", "Sentiment analysis", "Auto-classification", "Predictive routing"]
    },
    {
      icon: Database,
      title: "Data Security & Compliance",
      description: "Enterprise-grade security with encryption, audit logging, and compliance frameworks for GDPR, CCPA, and SOC 2.",
      features: ["Encryption at rest", "GDPR/CCPA ready", "Audit trails", "Role-based access"]
    },
    {
      icon: Cpu,
      title: "Scalability & Performance",
      description: "High-throughput workflow design handling 10,000+ daily executions with queue management and resource optimization.",
      features: ["10K+ daily runs", "Queue management", "Auto-scaling", "Cost optimization"]
    },
    {
      icon: Globe,
      title: "Cross-Platform Workflows",
      description: "Platform-agnostic design enabling seamless migration between n8n, Zapier, and Make.com with multi-platform redundancy.",
      features: ["Platform migration", "Vendor independence", "Multi-tool sync", "Backup workflows"]
    },
    {
      icon: Activity,
      title: "Analytics & Monitoring",
      description: "Comprehensive execution tracking with real-time dashboards, SLA monitoring, and performance metrics for continuous optimization.",
      features: ["Real-time dashboards", "SLA tracking", "Performance metrics", "Error analytics"]
    }
  ];

  const technologies = [
    "n8n", "Zapier", "Make.com", "Webhooks", "REST APIs",
    "OAuth 2.0", "JavaScript", "Python", "PostgreSQL", "AWS"
  ];

  return (
    <section id="capabilities" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-50" />
      
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Automation <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive workflow automation capabilities spanning integration, reliability, and intelligent processing
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-xl p-6 card-hover"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <capability.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{capability.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{capability.description}</p>
              <ul className="space-y-2">
                {capability.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass rounded-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 db-grid opacity-20" />
          <h3 className="text-xl font-semibold mb-8 text-center relative z-10">
            Automation Technology Stack
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            {technologies.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.05 }}
                className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium"
              >
                {tech}
              </motion.div>
            ))}
          </div>

          {/* Workflow Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 relative z-10">
            {[
              { label: "Daily Executions", value: "10,000+" },
              { label: "Apps Integrated", value: "50+" },
              { label: "Uptime", value: "99.9%" },
              { label: "Hours Saved/Month", value: "800+" }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
