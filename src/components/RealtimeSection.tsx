import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Radio, Wifi, Activity, ArrowUp, ArrowDown, RefreshCw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RealtimeEvent {
  id: number;
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  timestamp: string;
}

export const RealtimeSection = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [events, setEvents] = useState<RealtimeEvent[]>([
    { id: 1, type: "INSERT", table: "users", timestamp: "12:34:56" },
    { id: 2, type: "UPDATE", table: "projects", timestamp: "12:34:58" },
    { id: 3, type: "INSERT", table: "messages", timestamp: "12:35:01" },
  ]);
  const [subscriptionCount, setSubscriptionCount] = useState(3);
  const [eventsPerSecond, setEventsPerSecond] = useState(12);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Simulate real-time events
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      const types: ("INSERT" | "UPDATE" | "DELETE")[] = ["INSERT", "UPDATE", "DELETE"];
      const tables = ["users", "projects", "messages", "analytics", "sessions"];
      
      const newEvent: RealtimeEvent = {
        id: Date.now(),
        type: types[Math.floor(Math.random() * types.length)],
        table: tables[Math.floor(Math.random() * tables.length)],
        timestamp: new Date().toLocaleTimeString(),
      };

      setEvents((prev) => [newEvent, ...prev.slice(0, 9)]);
      setEventsPerSecond(Math.floor(Math.random() * 20) + 5);
    }, 2000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const getEventColor = (type: string) => {
    switch (type) {
      case "INSERT": return "text-insert bg-insert/10";
      case "UPDATE": return "text-update bg-update/10";
      case "DELETE": return "text-delete bg-delete/10";
      default: return "text-muted-foreground";
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "INSERT": return <ArrowUp className="w-3 h-3" />;
      case "UPDATE": return <RefreshCw className="w-3 h-3" />;
      case "DELETE": return <ArrowDown className="w-3 h-3" />;
      default: return null;
    }
  };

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
          <span className="text-primary font-mono text-sm mb-4 block">// REALTIME</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Live <span className="gradient-text">Subscriptions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience Supabase Realtime capabilities with live event streaming and WebSocket connections
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Live Event Monitor */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold flex items-center gap-2">
                <Radio className="w-5 h-5 text-primary" />
                Live Event Stream
              </h3>
              <Button
                size="sm"
                variant={isConnected ? "default" : "outline"}
                onClick={() => setIsConnected(!isConnected)}
                className="gap-2"
              >
                <Wifi className={`w-4 h-4 ${isConnected ? "text-primary-foreground" : ""}`} />
                {isConnected ? "Connected" : "Disconnected"}
              </Button>
            </div>

            {/* Events List */}
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/50"
                >
                  <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-mono ${getEventColor(event.type)}`}>
                    {getEventIcon(event.type)}
                    {event.type}
                  </span>
                  <span className="text-sm text-foreground">{event.table}</span>
                  <span className="text-xs text-muted-foreground ml-auto font-mono">
                    {event.timestamp}
                  </span>
                </motion.div>
              ))}
            </div>

            {!isConnected && (
              <div className="mt-4 p-4 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
                WebSocket disconnected. Click "Connect" to resume.
              </div>
            )}
          </motion.div>

          {/* Stats & Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Connection Status */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Connection Metrics
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Active Subscriptions</p>
                  <p className="text-3xl font-bold text-primary">{subscriptionCount}</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Events/sec</p>
                  <p className="text-3xl font-bold text-supabase-teal">{eventsPerSecond}</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Latency</p>
                  <p className="text-3xl font-bold text-supabase-blue">24ms</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Uptime</p>
                  <p className="text-3xl font-bold text-foreground">99.9%</p>
                </div>
              </div>
            </div>

            {/* Data Flow Visualization */}
            <div className="glass rounded-2xl p-6 relative overflow-hidden">
              <h3 className="font-semibold mb-4">Data Flow</h3>
              
              <div className="flex items-center justify-between relative">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-2 mx-auto">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">Client</p>
                </div>

                {/* Animated Connection */}
                <div className="flex-1 mx-4 relative">
                  <div className="h-px bg-border" />
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary"
                    animate={{ x: [0, 100, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    style={{ left: "0%" }}
                  />
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-supabase-teal"
                    animate={{ x: [100, 0, 100] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    style={{ left: "0%" }}
                  />
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-supabase-teal/10 flex items-center justify-center mb-2 mx-auto">
                    <Radio className="w-8 h-8 text-supabase-teal" />
                  </div>
                  <p className="text-xs text-muted-foreground">Realtime</p>
                </div>

                <div className="flex-1 mx-4 relative">
                  <div className="h-px bg-border" />
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-supabase-blue"
                    animate={{ x: [0, 100, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                    style={{ left: "0%" }}
                  />
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-xl bg-supabase-blue/10 flex items-center justify-center mb-2 mx-auto">
                    <Database className="w-8 h-8 text-supabase-blue" />
                  </div>
                  <p className="text-xs text-muted-foreground">PostgreSQL</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Import Database icon for the component
import { Database } from "lucide-react";
