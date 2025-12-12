import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Radio, Activity, Zap, Database } from "lucide-react";

export const RealtimeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="realtime" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-radial from-supabase-teal/5 via-transparent to-transparent" />
      
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Real-time</span> Architecture
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building scalable applications with Supabase Realtime, PostgreSQL, and Edge Functions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Radio className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Live Subscriptions</h3>
            <p className="text-muted-foreground mb-4">
              WebSocket-powered real-time updates for collaborative features, live dashboards, and instant notifications.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary" />
                Presence tracking
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary" />
                Broadcast channels
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary" />
                Database changes
              </li>
            </ul>
          </motion.div>

          {/* Feature Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-8"
          >
            <div className="w-16 h-16 rounded-xl bg-supabase-teal/10 flex items-center justify-center mb-6">
              <Database className="w-8 h-8 text-supabase-teal" />
            </div>
            <h3 className="text-xl font-semibold mb-3">PostgreSQL Expertise</h3>
            <p className="text-muted-foreground mb-4">
              Advanced database design with complex schemas, triggers, functions, and performance optimization.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-teal" />
                Schema design
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-teal" />
                Query optimization
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-teal" />
                Migration strategies
              </li>
            </ul>
          </motion.div>

          {/* Feature Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-8"
          >
            <div className="w-16 h-16 rounded-xl bg-supabase-blue/10 flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-supabase-blue" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Edge Functions</h3>
            <p className="text-muted-foreground mb-4">
              Serverless Deno functions for API endpoints, webhooks, and third-party integrations at the edge.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-blue" />
                API development
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-blue" />
                Webhook handlers
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-supabase-blue" />
                Background jobs
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Architecture Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 db-grid opacity-20" />
          <h3 className="text-xl font-semibold mb-8 text-center relative z-10">
            Technology Stack
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-6 relative z-10">
            {[
              { name: "React/Next.js", color: "primary" },
              { name: "PostgreSQL", color: "supabase-teal" },
              { name: "Realtime", color: "primary" },
              { name: "Edge Functions", color: "supabase-blue" },
              { name: "Row Level Security", color: "primary" },
              { name: "TypeScript", color: "supabase-teal" }
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="px-6 py-3 rounded-xl bg-card border border-border text-sm font-medium hover:border-primary/50 transition-colors"
              >
                {item.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
