import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Radio, Activity, Zap, Play, Shield, Tv } from "lucide-react";

export const StreamingCapabilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const capabilities = [
    {
      icon: Radio,
      title: "Live Streaming",
      description: "Ultra-low latency live broadcasting with WebRTC and LL-HLS. Support for RTMP ingestion, multi-camera setups, and DVR functionality.",
      features: ["< 500ms latency", "10K+ concurrent viewers", "Multi-camera angles", "Live DVR"]
    },
    {
      icon: Play,
      title: "Adaptive Streaming",
      description: "Multi-bitrate HLS/DASH delivery with intelligent ABR algorithms. Automatic quality switching based on network conditions.",
      features: ["4K/HDR support", "Multi-CDN failover", "Smart buffering", "Bandwidth optimization"]
    },
    {
      icon: Shield,
      title: "DRM & Security",
      description: "Enterprise-grade content protection with multi-DRM support. Secure token authentication and forensic watermarking.",
      features: ["Widevine/FairPlay", "AES-128 encryption", "Geo-blocking", "Token auth"]
    },
    {
      icon: Zap,
      title: "Video Processing",
      description: "Automated transcoding pipelines with FFmpeg. Multi-format encoding with hardware acceleration and thumbnail generation.",
      features: ["50TB+ daily", "H.264/H.265/AV1", "GPU acceleration", "Auto-scaling"]
    },
    {
      icon: Tv,
      title: "Multi-Platform Players",
      description: "Cross-platform player development for web, mobile, and TV platforms. Customizable UI with advanced playback controls.",
      features: ["iOS/Android native", "Smart TV apps", "Web players", "Chromecast/AirPlay"]
    },
    {
      icon: Activity,
      title: "Analytics & QoS",
      description: "Real-time playback analytics and quality monitoring. Track viewer engagement, buffering events, and CDN performance.",
      features: ["Real-time metrics", "QoE scoring", "Error tracking", "CDN analytics"]
    }
  ];

  return (
    <section id="capabilities" className="relative py-32">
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
            Streaming <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive video streaming solutions from ingest to playback
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index }}
              className="glass rounded-2xl p-8"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <capability.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{capability.title}</h3>
              <p className="text-muted-foreground mb-6">
                {capability.description}
              </p>
              <ul className="space-y-2">
                {capability.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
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
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 glass rounded-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 db-grid opacity-20" />
          <h3 className="text-xl font-semibold mb-8 text-center relative z-10">
            Technology Stack
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-6 relative z-10">
            {[
              "HLS/DASH",
              "WebRTC",
              "FFmpeg",
              "Wowza",
              "AWS MediaServices",
              "Cloudflare Stream",
              "Video.js",
              "Widevine DRM",
              "Nginx-RTMP",
              "Docker/K8s"
            ].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + i * 0.08 }}
                className="px-6 py-3 rounded-xl bg-card border border-border text-sm font-medium hover:border-primary/50 transition-colors"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
