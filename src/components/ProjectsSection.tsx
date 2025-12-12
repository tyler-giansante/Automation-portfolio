import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Play, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "FloSports - Live Sports Streaming",
    description: "Premium multi-sport OTT platform delivering live events and VOD content across 20+ sports verticals. Features low-latency HLS, real-time stats integration, and multi-device adaptive streaming serving millions of viewers.",
    category: "Live Sports Platform",
    technologies: ["HLS", "Low-Latency", "Multi-CDN", "DRM", "Analytics"],
    technical: `// HLS Manifest with Low-Latency Configuration
#EXTM3U
#EXT-X-VERSION:6
#EXT-X-TARGETDURATION:4
#EXT-X-SERVER-CONTROL:CAN-BLOCK-RELOAD=YES,PART-HOLD-BACK=1.0
#EXT-X-PART-INF:PART-TARGET=0.33333
#EXT-X-MEDIA-SEQUENCE:52374
#EXT-X-MAP:URI="init.mp4"

#EXT-X-PROGRAM-DATE-TIME:2025-12-11T18:30:00.000Z
#EXT-X-PART:DURATION=0.33333,URI="segment52374_part0.m4s"
#EXTINF:4.00000,
segment52374.m4s`,
    github: "https://github.com",
    demo: "https://www.flosports.tv",
    connected: true,
  },
  {
    id: 2,
    title: "CorePlay - IPTV Platform",
    description: "Enterprise IPTV service delivering 300K+ live channels with multi-bitrate support (SD/HD/FHD/4K). Features EPG integration, reseller management, concurrent stream control, and cross-platform player deployment.",
    category: "IPTV Service",
    technologies: ["IPTV", "EPG", "Multi-bitrate", "Player SDK", "Reseller Portal"],
    technical: `// Multi-Bitrate Stream Configuration
const streamConfig = {
  sources: [
    { src: 'channel-4k.m3u8', type: 'application/x-mpegURL', label: '4K', res: 2160 },
    { src: 'channel-fhd.m3u8', type: 'application/x-mpegURL', label: 'FHD', res: 1080 },
    { src: 'channel-hd.m3u8', type: 'application/x-mpegURL', label: 'HD', res: 720 },
    { src: 'channel-sd.m3u8', type: 'application/x-mpegURL', label: 'SD', res: 480 }
  ],
  hlsConfig: {
    maxBufferLength: 30,
    maxMaxBufferLength: 600,
    liveSyncDuration: 3
  }
};`,
    github: "https://github.com",
    demo: "https://coreplay.tv",
    connected: true,
  },
  {
    id: 3,
    title: "Hibox.tv - White-Label OTT Middleware",
    description: "B2B white-label streaming platform powering 200+ installations across 25 countries. Delivers turn-key IPTV solutions with middleware, STB integration, multi-device support, and enterprise management dashboards.",
    category: "B2B Platform",
    technologies: ["Multi-tenant", "White-label", "Middleware", "STB", "Enterprise"],
    technical: `// Multi-Tenant Stream Authorization
POST /api/v1/stream/authorize
{
  "tenant_id": "hibox_client_001",
  "user_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "channel_id": "ch_sports_hd",
  "device_id": "stb_livingroom_01",
  "ip_address": "203.0.113.42"
}

Response:
{
  "stream_url": "https://cdn.client001.hibox.tv/streams/...",
  "drm_license": "...",
  "expires_at": 1702322400
}`,
    github: "https://github.com",
    demo: "https://www.hibox.tv",
    connected: true,
  },
  {
    id: 4,
    title: "Live Event Streaming Engine",
    description: "WebRTC-based ultra-low latency streaming solution for live events and auctions. Achieves sub-500ms glass-to-glass latency with scalable SFU architecture, supporting 10K+ concurrent viewers per stream.",
    category: "Live Streaming",
    technologies: ["WebRTC", "SFU", "Low-Latency", "Scalability", "Real-time"],
    technical: `// WebRTC SFU Configuration
const rtcConfig = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    {
      urls: 'turn:turn.streaming.io:3478',
      username: 'streamuser',
      credential: 'streampass'
    }
  ],
  sdpSemantics: 'unified-plan',
  bundlePolicy: 'max-bundle'
};

// Simulcast Configuration for Scalability
const simulcast = {
  encodings: [
    { rid: 'h', maxBitrate: 2500000, scaleResolutionDownBy: 1 },
    { rid: 'm', maxBitrate: 900000, scaleResolutionDownBy: 2 },
    { rid: 'l', maxBitrate: 300000, scaleResolutionDownBy: 4 }
  ]
};`,
    github: "https://github.com",
    demo: "https://demo.streaming.io",
    connected: true,
  },
  {
    id: 5,
    title: "VOD Platform with DRM",
    description: "Netflix-style VOD platform with multi-DRM support (Widevine, FairPlay, PlayReady). Features secure token authentication, geo-blocking, forensic watermarking, and comprehensive playback analytics.",
    category: "VOD Platform",
    technologies: ["DRM", "Widevine", "FairPlay", "DASH", "Security"],
    technical: `// Multi-DRM License Configuration
const drmConfig = {
  widevine: {
    serverURL: 'https://license.widevine.com/proxy',
    httpRequestHeaders: {
      'X-AxDRM-Message': widevineToken
    }
  },
  fairplay: {
    serverURL: 'https://fps.streaming.io/license',
    certificateURL: 'https://fps.streaming.io/cert',
    licenseResponseType: 'arraybuffer'
  },
  playready: {
    serverURL: 'https://playready.streaming.io/license',
    httpRequestHeaders: {
      'X-PlayReady-Token': playreadyToken
    }
  }
};`,
    github: "https://github.com",
    demo: "https://vod.streaming.io",
    connected: true,
  },
  {
    id: 6,
    title: "Transcoding Pipeline (FFmpeg)",
    description: "Cloud-based video transcoding service processing 50TB+ daily. Automated multi-bitrate encoding with adaptive quality profiles, thumbnail generation, and distributed worker architecture using AWS MediaConvert.",
    category: "Video Processing",
    technologies: ["FFmpeg", "AWS", "Encoding", "Automation", "Cloud"],
    technical: `# FFmpeg Multi-Bitrate ABR Encoding
ffmpeg -i input.mp4 \\
  -c:v libx264 -preset medium -crf 23 \\
  -c:a aac -b:a 128k \\
  -filter_complex \\
  "[0:v]split=4[v1][v2][v3][v4]; \\
   [v1]scale=w=1920:h=1080[v1out]; \\
   [v2]scale=w=1280:h=720[v2out]; \\
   [v3]scale=w=854:h=480[v3out]; \\
   [v4]scale=w=640:h=360[v4out]" \\
  -map "[v1out]" -b:v:0 5000k -maxrate:v:0 5350k -bufsize:v:0 7500k \\
  -map "[v2out]" -b:v:1 2800k -maxrate:v:1 2996k -bufsize:v:1 4200k \\
  -map "[v3out]" -b:v:2 1400k -maxrate:v:2 1498k -bufsize:v:2 2100k \\
  -map "[v4out]" -b:v:3 800k -maxrate:v:3 856k -bufsize:v:3 1200k \\
  -map 0:a -var_stream_map "v:0,a:0 v:1,a:0 v:2,a:0 v:3,a:0" \\
  -hls_time 4 -hls_playlist_type vod \\
  -master_pl_name master.m3u8 \\
  -f hls output_%v/stream.m3u8`,
    github: "https://github.com",
    demo: "https://transcode.streaming.io",
    connected: true,
  },
];

const categories = ["All", "Live Sports Platform", "IPTV Service", "B2B Platform", "Live Streaming", "VOD Platform", "Video Processing"];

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
          <Play className="w-4 h-4" />
          Technical Implementation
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
            Streaming <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Enterprise video platforms delivering millions of streams daily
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
