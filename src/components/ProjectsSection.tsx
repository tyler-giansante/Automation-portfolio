import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Database, ChevronDown, ChevronUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "SubOut Transportation Marketplace",
    description: "B2B marketplace platform connecting charter bus operators nationwide with pre-booked transportation jobs. Features intelligent geofencing, real-time bidding, and automated pricing analytics.",
    category: "SaaS Platform",
    supabaseFeatures: ["Realtime", "PostgreSQL", "RLS", "Edge Functions"],
    schema: `CREATE TABLE charter_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  origin GEOGRAPHY(POINT),
  destination GEOGRAPHY(POINT),
  departure_date TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_job_geofence 
  ON charter_jobs USING GIST (origin);

-- Realtime subscription for live bids
SELECT * FROM bids WHERE job_id = $1;`,
    github: "https://github.com",
    demo: "https://subout.com",
    connected: true,
  },
  {
    id: 2,
    title: "Carrus Career Coaching Platform",
    description: "Career coaching marketplace connecting tech job seekers with 305+ vetted coaches from Meta, Amazon, Google, and other top companies. Features real-time scheduling, session management, and verified reviews.",
    category: "EdTech Platform",
    supabaseFeatures: ["Auth", "PostgreSQL", "Realtime", "Storage", "RLS"],
    schema: `CREATE TABLE coaching_sessions (
  id UUID PRIMARY KEY,
  coach_id UUID REFERENCES users(id),
  student_id UUID REFERENCES users(id),
  session_type TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'scheduled'
);

CREATE POLICY "students_own_sessions" ON coaching_sessions
  FOR SELECT USING (student_id = auth.uid());

-- Store session materials in Storage
-- Reviews and ratings with RLS`,
    github: "https://github.com",
    demo: "https://carrus.io",
    connected: true,
  },
  {
    id: 3,
    title: "Harcourts Real Estate Platform",
    description: "Enterprise real estate platform serving Australia's property market. Features property listings, digital appraisals, agent directory, and multi-office franchise management.",
    category: "Real Estate",
    supabaseFeatures: ["PostgreSQL", "Storage", "RLS", "Edge Functions"],
    schema: `CREATE TABLE properties (
  id UUID PRIMARY KEY,
  office_id UUID REFERENCES offices(id),
  address TEXT NOT NULL,
  price_estimate NUMERIC,
  status TEXT CHECK (status IN ('sale', 'rent', 'sold')),
  images TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE POLICY "office_isolation" ON properties
  FOR ALL USING (
    office_id IN (
      SELECT office_id FROM agents 
      WHERE user_id = auth.uid()
    )
  );`,
    github: "https://github.com",
    demo: "https://harcourts.net/au",
    connected: true,
  },
  {
    id: 4,
    title: "TradingView Social Trading Platform",
    description: "Comprehensive financial markets platform serving 100M+ traders with real-time charting, social trading network, and multi-asset market data. Features community-driven analysis and custom indicators.",
    category: "FinTech Platform",
    supabaseFeatures: ["Realtime", "PostgreSQL", "Edge Functions", "Storage"],
    schema: `CREATE TABLE trading_ideas (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  symbol TEXT NOT NULL,
  analysis TEXT NOT NULL,
  visibility TEXT DEFAULT 'public',
  likes_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Realtime market data subscriptions
const channel = supabase
  .channel('market:BTC-USD')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'market_data'
  }, (payload) => {
    updateChart(payload.new)
  })
  .subscribe()`,
    github: "https://github.com",
    demo: "https://www.tradingview.com",
    connected: true,
  },
  {
    id: 5,
    title: "OrangeTheory Fitness Management",
    description: "Multi-location fitness platform managing boutique studios nationwide. Features class scheduling, member performance tracking, heart rate monitoring integration, and franchise operations management.",
    category: "SaaS Platform",
    supabaseFeatures: ["Auth", "PostgreSQL", "Realtime", "RLS", "Edge Functions"],
    schema: `CREATE TABLE class_bookings (
  id UUID PRIMARY KEY,
  studio_id UUID REFERENCES studios(id),
  member_id UUID REFERENCES members(id),
  class_id UUID REFERENCES classes(id),
  booking_status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE POLICY "studio_tenant_isolation" 
  ON class_bookings FOR ALL USING (
    studio_id = (
      SELECT studio_id FROM members 
      WHERE id = member_id
    )
  );

-- Real-time class capacity updates`,
    github: "https://github.com",
    demo: "https://www.orangetheory.com",
    connected: true,
  },
  {
    id: 6,
    title: "FundedByMe Crowdfunding Platform",
    description: "Equity crowdfunding platform connecting accredited investors with pre-vetted growth companies. Features primary and secondary markets, automated KYC/compliance workflows, and portfolio management.",
    category: "FinTech Platform",
    supabaseFeatures: ["Auth", "PostgreSQL", "Storage", "RLS", "Edge Functions"],
    schema: `CREATE TABLE investments (
  id UUID PRIMARY KEY,
  investor_id UUID REFERENCES users(id),
  company_id UUID REFERENCES companies(id),
  amount NUMERIC NOT NULL,
  equity_percentage NUMERIC,
  status TEXT CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE POLICY "investor_privacy" ON investments
  FOR SELECT USING (investor_id = auth.uid());

-- Edge Function for KYC verification
Deno.serve(async (req) => {
  const kycResult = await verifyIdentity()
  return new Response(JSON.stringify(kycResult))
})`,
    github: "https://github.com",
    demo: "https://www.fundedbyme.com",
    connected: true,
  },
  {
    id: 7,
    title: "Audi Princeton Dealership",
    description: "Automotive dealership platform with comprehensive inventory management, customer relationship tools, service appointment scheduling, and real-time availability tracking.",
    category: "E-commerce",
    supabaseFeatures: ["PostgreSQL", "Storage", "Auth", "Realtime"],
    schema: `CREATE TABLE vehicle_inventory (
  id UUID PRIMARY KEY,
  vin TEXT UNIQUE NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INT NOT NULL,
  price NUMERIC NOT NULL,
  status TEXT DEFAULT 'available',
  images TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE service_appointments (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES customers(id),
  vehicle_vin TEXT REFERENCES vehicle_inventory(vin),
  scheduled_at TIMESTAMPTZ NOT NULL,
  service_type TEXT NOT NULL
);`,
    github: "https://github.com",
    demo: "https://www.audiprinceton.com",
    connected: false,
  },
];

const categories = ["All", "SaaS Platform", "FinTech Platform", "EdTech Platform", "Real Estate", "E-commerce"];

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
          Live Site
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
            Production <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Enterprise applications built with Supabase, serving millions of users worldwide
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
