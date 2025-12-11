import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Database, ChevronDown, ChevronUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Real-time Analytics Dashboard",
    description: "Live data visualization with Supabase Realtime subscriptions and complex aggregations",
    category: "Real-time Dashboards",
    supabaseFeatures: ["Realtime", "PostgreSQL", "Edge Functions"],
    schema: `CREATE TABLE analytics (
  id UUID PRIMARY KEY,
  event_type TEXT NOT NULL,
  user_id UUID REFERENCES users(id),
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: true,
  },
  {
    id: 2,
    title: "Multi-tenant SaaS Platform",
    description: "Enterprise application with Row Level Security for complete data isolation",
    category: "Full Stack Applications",
    supabaseFeatures: ["RLS", "Auth", "PostgreSQL", "Storage"],
    schema: `CREATE POLICY "tenant_isolation" ON projects
  FOR ALL USING (
    tenant_id = (
      SELECT tenant_id FROM users
      WHERE id = auth.uid()
    )
  );`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: true,
  },
  {
    id: 3,
    title: "E-commerce Inventory System",
    description: "Real-time inventory tracking with complex PostgreSQL triggers and functions",
    category: "Database Design",
    supabaseFeatures: ["PostgreSQL", "Functions", "Triggers"],
    schema: `CREATE FUNCTION update_inventory()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE products
  SET stock = stock - NEW.quantity
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: false,
  },
  {
    id: 4,
    title: "Collaborative Workspace",
    description: "Real-time document editing with presence indicators and conflict resolution",
    category: "Real-time Dashboards",
    supabaseFeatures: ["Realtime", "Presence", "Broadcast"],
    schema: `-- Realtime subscription
const channel = supabase
  .channel('document:123')
  .on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState()
  })
  .subscribe()`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: true,
  },
  {
    id: 5,
    title: "OAuth Authentication Hub",
    description: "Custom auth flows with multiple providers and advanced session management",
    category: "Authentication Systems",
    supabaseFeatures: ["Auth", "OAuth", "JWT", "RLS"],
    schema: `-- Protected route middleware
const { data: { user } } = 
  await supabase.auth.getUser()

if (!user) {
  redirect('/login')
}`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: true,
  },
  {
    id: 6,
    title: "API Gateway with Edge Functions",
    description: "Serverless API layer with rate limiting, validation, and external integrations",
    category: "Full Stack Applications",
    supabaseFeatures: ["Edge Functions", "PostgreSQL", "Webhooks"],
    schema: `Deno.serve(async (req) => {
  const { data, error } = await supabase
    .from('requests')
    .insert({ 
      method: req.method,
      path: new URL(req.url).pathname 
    })
  
  return new Response(JSON.stringify(data))
})`,
    github: "https://github.com",
    demo: "https://demo.com",
    connected: true,
  },
];

const categories = ["All", "Full Stack Applications", "Database Design", "Real-time Dashboards", "Authentication Systems"];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [showSchema, setShowSchema] = useState(false);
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
              {project.connected ? "Live Connection" : "Demo Mode"}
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

        {/* Supabase Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.supabaseFeatures.map((feature) => (
            <span
              key={feature}
              className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary font-mono"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Schema Preview Toggle */}
      <button
        onClick={() => setShowSchema(!showSchema)}
        className="w-full px-6 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground border-t border-border transition-colors"
      >
        <span className="flex items-center gap-2">
          <Database className="w-4 h-4" />
          Schema Preview
        </span>
        {showSchema ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {/* Schema Code */}
      <motion.div
        initial={false}
        animate={{ height: showSchema ? "auto" : 0 }}
        className="overflow-hidden"
      >
        <pre className="p-4 bg-code-bg text-xs font-mono text-muted-foreground overflow-x-auto">
          <code>{project.schema}</code>
        </pre>
      </motion.div>

      {/* Actions */}
      <div className="p-4 pt-0 flex gap-2">
        <Button size="sm" variant="outline" className="flex-1 gap-2">
          <Github className="w-4 h-4" />
          Code
        </Button>
        <Button size="sm" className="flex-1 gap-2">
          <ExternalLink className="w-4 h-4" />
          Demo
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
            Built with <span className="gradient-text">Supabase</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Real applications showcasing the power of PostgreSQL and real-time features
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

        {/* Load from Supabase indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground">
            <Zap className="w-4 h-4 text-primary" />
            Projects loaded dynamically from Supabase
          </div>
        </motion.div>
      </div>
    </section>
  );
};
