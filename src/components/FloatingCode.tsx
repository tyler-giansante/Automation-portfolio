import { motion } from "framer-motion";

const codeSnippets = [
  { code: "SELECT * FROM users", x: "10%", y: "20%", delay: 0 },
  { code: "INSERT INTO projects", x: "80%", y: "15%", delay: 0.5 },
  { code: '{ "id": "uuid" }', x: "15%", y: "70%", delay: 1 },
  { code: "RLS: auth.uid()", x: "75%", y: "75%", delay: 1.5 },
  { code: "CREATE TABLE", x: "5%", y: "45%", delay: 2 },
  { code: "edge_function()", x: "85%", y: "50%", delay: 2.5 },
];

const dataParticles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 10 + 15,
}));

export const FloatingCode = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Code Snippets */}
      {codeSnippets.map((snippet, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [0.9, 1, 0.9],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 6,
            delay: snippet.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ left: snippet.x, top: snippet.y }}
          className="absolute font-mono text-xs sm:text-sm px-3 py-1.5 rounded-lg bg-card/50 border border-border/50 text-primary/70 backdrop-blur-sm"
        >
          {snippet.code}
        </motion.div>
      ))}

      {/* Data Particles */}
      {dataParticles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ x: `${particle.x}%`, y: "100%" }}
          animate={{
            y: [100, -20],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: particle.id * 0.5,
          }}
          style={{ left: `${particle.x}%` }}
          className="absolute"
        >
          <div
            style={{ width: particle.size, height: particle.size }}
            className="rounded-full bg-primary/40"
          />
        </motion.div>
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--supabase-green))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--supabase-teal))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 100 200 Q 400 100 700 300 T 1200 200"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="1"
          className="connection-line"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 3, delay: 1 }}
        />
        <motion.path
          d="M 200 500 Q 500 300 800 500 T 1100 400"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="1"
          className="connection-line"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 3, delay: 1.5 }}
        />
      </svg>
    </div>
  );
};
