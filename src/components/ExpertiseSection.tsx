import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Plug, Network, Database, Shield, Briefcase, Box } from "lucide-react";

const skills = [
  {
    icon: Plug,
    name: "API Integration & Development",
    level: 95,
    description: "RESTful/GraphQL APIs, OAuth 2.0, webhooks, rate limiting",
  },
  {
    icon: Network,
    name: "Workflow Architecture & Design",
    level: 92,
    description: "Complex multi-step flows, conditional logic, error handling",
  },
  {
    icon: Database,
    name: "Data Transformation & ETL",
    level: 90,
    description: "JSON/XML parsing, data mapping, validation, enrichment",
  },
  {
    icon: Shield,
    name: "Error Handling & Reliability",
    level: 94,
    description: "Retry logic, circuit breakers, monitoring, graceful degradation",
  },
  {
    icon: Briefcase,
    name: "Business Process Automation",
    level: 88,
    description: "CRM, marketing, finance, HR workflows, process optimization",
  },
  {
    icon: Box,
    name: "Integration Platform Mastery",
    level: 93,
    description: "n8n, Zapier, Make.com - custom nodes, advanced features",
  },
];

const SkillCard = ({ skill, index }: { skill: typeof skills[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-xl p-6 card-hover"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <skill.icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">{skill.name}</h3>
          <p className="text-sm text-muted-foreground">{skill.description}</p>
        </div>
      </div>
      
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-2 text-sm">
        <span className="text-muted-foreground">Proficiency</span>
        <span className="text-primary font-mono">{skill.level}%</span>
      </div>
    </motion.div>
  );
};

export const ExpertiseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="expertise" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-50" />
      
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// EXPERTISE</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Automation <span className="gradient-text">Mastery</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Expert in designing and implementing production-grade workflow automation across n8n, Zapier, and Make.com platforms
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 glass rounded-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 db-grid opacity-20" />
          <h3 className="text-xl font-semibold mb-8 text-center relative z-10">
            Automation Workflow Architecture
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 relative z-10">
            {["Trigger", "Validate", "Transform", "Route", "Execute", "Monitor"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="relative"
              >
                <div className="px-6 py-3 rounded-xl bg-card border border-border text-sm font-medium">
                  {item}
                </div>
                {i < 5 && (
                  <motion.div
                    className="hidden sm:block absolute top-1/2 -right-4 sm:-right-6 w-4 sm:w-8 h-px bg-gradient-to-r from-primary/50 to-transparent"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: 1 + i * 0.1 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
