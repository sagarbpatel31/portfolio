import resumeData from "./resume-data.json";

const homeAddress = resumeData.homeAddress;

export const profile = {
  name: "Sagar Patel",
  title: "Software Validation Engineer | Systems & AI Engineer",
  tagline:
    "Software validation engineer at Microsoft working on firmware verification, platform bring-up, BIOS validation, and production readiness for AI platforms, with a background in embedded Linux, edge AI, robotics, and high-performance networking.",
  shortBio:
    "Software Validation Engineer at Microsoft with 5+ years building and validating production systems across AI platform firmware, embedded Linux, high-performance networking, GPU-accelerated edge AI, and robotics.",
  bio: "I build and validate software across the hardware-to-AI stack. At Microsoft, I validate firmware for AI platforms through software-driven verification, platform bring-up, BIOS validation, and production-readiness testing. Previously at Ciena, I engineered embedded Linux networking firmware and Jetson Orin inference pipelines; at Cisco, I built P4-programmable data-plane pipelines and AI traffic intelligence on BlueField DPUs; and at TCS, I wrote bare-metal RTOS firmware for ARM telecom edge nodes. On the side, I'm building Watchpoint, StepAhead, FieldFix, and SignalForge, with hackathon-tested work across multi-agent AI and humanoid robotics.",
  homeAddress,
  location: `${homeAddress.addressLocality}, ${homeAddress.addressRegion}`,
  email: "sagar@myjobemails.com",
  avatarUrl: "/profile.jpeg",
  resumeUrl: "/resume.pdf",
  status: "Software Validation Engineer at Microsoft | Open to systems, robotics, edge AI, and embedded software roles",
  focusAreas: [
    "AI Platform & Firmware Validation",
    "Physical AI & Robotics",
    "Forward Deployed Engineering",
    "Gen AI & Multi-Agent Systems",
    "Embedded Linux & BSP",
    "Edge AI & GPU Inference",
    "High-Performance Networking",
    "Systems Programming (C/C++)",
  ],
  openTo: [
    "Physical AI / Robotics engineering",
    "Forward Deployed Engineer roles",
    "Gen AI / Multi-Agent software",
    "Embedded software engineering",
    "Edge AI & inference optimization",
    "Early-stage & high-ownership roles",
  ],
};
