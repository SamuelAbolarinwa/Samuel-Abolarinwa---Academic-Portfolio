/**
 * Academic Portfolio of Samuel Ayomide Abolarinwa
 * Design layout inspired by Yi Ren's acad-homepage and Honour Obed's academic portfolio.
 * Maintained with custom React 19 + TypeScript + Tailwind CSS implementation.
 */

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUpRight, 
  ExternalLink,
  MapPin, 
  GraduationCap, 
  ChevronDown, 
  ChevronUp,
  Menu,
  X
} from 'lucide-react';
import profileImg from './profile.jpg';
import { Gallery } from './components/Gallery';

interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  standing: string;
}

interface ResearchExperience {
  institution: string;
  location: string;
  role: string;
  period: string;
  supervisors: string;
  siteUrl?: string;
  points: string[];
}

interface PublicationLink {
  label: string;
  url: string;
  isGitHub?: boolean;
}

interface Publication {
  id: string; // e.g. "C1", "P1", "P2"
  type: 'Conference Paper' | 'Poster Presentation';
  status: string;
  title: string;
  isDescriptiveTitle?: boolean;
  authors?: Array<{ name: string; isAuthor: boolean }>;
  venue: string;
  year: string;
  publicationDate?: string;
  doi?: string;
  ieeeXploreUrl?: string;
  notes?: string;
  links?: PublicationLink[];
}

interface ProjectLink {
  label: string;
  url: string;
  isGitHub?: boolean;
  targetId?: string;
}

interface Project {
  id?: string;
  projectType?: string;
  title: string;
  year?: string;
  award?: string;
  status?: string;
  description: string;
  tools: string[];
  links?: ProjectLink[];
  galleryId?: string;
}

interface CommunityRole {
  id?: string;
  role: string;
  organization: string;
  period: string;
  featuredActivity?: string;
  eventDate?: string;
  roleLabel?: string;
  activity: string;
  stats?: string[];
  galleryId?: string;
}

interface AwardItem {
  title: string;
  organization: string;
  year?: string;
  details?: string;
  certificateUrl?: string;
  certificateLabel?: string;
}

interface NewsItem {
  date: string;
  description: string;
  targetId?: string;
  linkLabel?: string;
}

interface ProfileLink {
  id: string;
  label: string;
  url: string;
  kind: 'email' | 'linkedin' | 'github' | 'scholar';
  isExternal?: boolean;
}

export default function App() {
  const [showAllNews, setShowAllNews] = useState(false);
  const [showSecondaryProjects, setShowSecondaryProjects] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile navigation on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Profile links configuration; add Google Scholar URL when available
  const profileLinks: ProfileLink[] = [
    {
      id: "link-email",
      label: "Email",
      url: "mailto:abolarinwasa@gmail.com",
      kind: "email"
    },
    {
      id: "link-linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/in/samuel-abolarinwa-02b070295",
      kind: "linkedin",
      isExternal: true
    },
    {
      id: "link-github",
      label: "GitHub",
      url: "https://github.com/SamuelAbolarinwa",
      kind: "github",
      isExternal: true
    },
    {
      id: "link-scholar",
      label: "Google Scholar",
      url: "", // Populate with Google Scholar profile URL once created
      kind: "scholar",
      isExternal: true
    }
  ];
  const activeProfileLinks = profileLinks.filter((link) => Boolean(link.url));

  const education: EducationItem = {
    institution: "Federal University of Technology, Minna (FUT Minna)",
    degree: "B.Eng. in Mechatronics Engineering",
    location: "Minna, Nigeria",
    period: "2023–2027 (expected completion)",
    standing: "CGPA: 4.63 / 5.00 · Official graduation: February 2028"
  };

  const researchExperiences: ResearchExperience[] = [
    {
      institution: "Advanced Engineering Innovation Research Group (AEIRG)",
      location: "Minna, Nigeria",
      role: "Undergraduate Research Intern",
      period: "May 2026–present",
      supervisors: "Dr Taliha Abiodun Folorunso and Dr Jibril Abdullahi Bala",
      siteUrl: "https://aeirg.com.ng/",
      points: [
        "Rebuilt a functional attendance platform integrating ESP32 firmware, Supabase, web and React Native clients, RFID/fingerprint input, local logging and synchronisation.",
        "Designed an offline workflow using BLE time synchronisation, proximity checks, face verification, liveness checks and cryptographic tokens, informed by laboratory feedback.",
        "Ran Nav2 planner benchmarking on a map of roads around Minna General Hospital, collated experimental outputs and wrote the results section for the accepted NIGERCON paper.",
        "Prepared a review manuscript on intelligent and adaptive PID control with supervisory feedback (status: manuscript in preparation)."
      ]
    },
    {
      institution: "Green Wireless Networking (GWIN) Research Group",
      location: "Minna, Nigeria",
      role: "Undergraduate Research Assistant",
      period: "March 2024–present",
      supervisors: "Prof. Elizabeth N. Onwuka and Dr Michael David",
      points: [
        "Contributed to a TETFund-supported wearable anxiety-detection project, working on physiological data acquisition and interfaces for heart rate, blood pressure and EEG signals."
      ]
    }
  ];

  // Exactly 1 accepted paper under Publications
  // IEEE Xplore URL, DOI and final publication date (anticipated December 2026) will appear automatically once populated
  const publications: Publication[] = [
    {
      id: "C1",
      type: "Conference Paper",
      status: "Accepted and presented at IEEE NIGERCON 2026 by a co-author; forthcoming in IEEE Xplore.",
      title: "Comparative Evaluation of Nav2 Path-Planning Algorithms for Autonomous Emergency-Response Navigation on a Real Nigerian Urban Road Network",
      authors: [
        { name: "Obed Honour Eje", isAuthor: false },
        { name: "Samuel Ayomide Abolarinwa", isAuthor: true },
        { name: "Oluwatosin Kolade", isAuthor: false },
        { name: "Glory Bagai", isAuthor: false },
        { name: "Jibril Abdullahi Bala", isAuthor: false }
      ],
      venue: "IEEE NIGERCON 2026",
      year: "2026",
      publicationDate: undefined,
      doi: undefined,
      ieeeXploreUrl: undefined,
      notes: "Ran planner experiments, collated results and authored results section",
      links: [
        {
          label: "Manuscript",
          url: "https://drive.google.com/file/d/1PxA1xBetfCNftygb3TLmltafws0BBiN5/view?usp=drive_link"
        },
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/ros2-nav2-comparative-evaluation-of-path-planners",
          isGitHub: true
        }
      ]
    }
  ];

  // Exactly 2 co-authored posters under Posters & Presentations
  const posters: Publication[] = [
    {
      id: "P2",
      type: "Poster Presentation",
      status: "Co-authored poster; presented by Obed Honour Eje",
      title: "Adaptive Low-Light Enhancement for Road Anomaly Detection: A Multi-Architecture Benchmark and Edge Deployment Study",
      authors: [
        { name: "Obed Honour Eje", isAuthor: false },
        { name: "Glory Kuzayet Bagai", isAuthor: false },
        { name: "Oluwatosin Kolade", isAuthor: false },
        { name: "Samuel Ayomide Abolarinwa", isAuthor: true },
        { name: "Jibril Abdullahi Bala", isAuthor: false }
      ],
      venue: "Deep Learning Indaba 2026, Pan-Atlantic University, Lagos, Nigeria",
      year: "2026",
      notes: "Event dates: 2–7 August 2026; presented by Obed Honour Eje (Poster ID: GP-17)",
      links: [
        {
          label: "Poster PDF",
          url: "https://drive.google.com/file/d/1VcqZy3lxdh1MiQDyTwlb_WfunWTI5R4z/view?usp=drive_link"
        },
        {
          label: "Official Programme",
          url: "https://deeplearningindaba.com/2026/posters-2026/"
        },
        {
          label: "Event",
          url: "https://deeplearningindaba.com/2026/"
        }
      ]
    },
    {
      id: "P1",
      type: "Poster Presentation",
      status: "Co-authored poster; presented at IndabaX Nigeria 2026",
      title: "Road anomaly detection research",
      isDescriptiveTitle: true,
      venue: "IndabaX Nigeria 2026, University of Ibadan, Ibadan, Nigeria",
      year: "2026",
      notes: "Event dates: 11–14 May 2026; formal title and full author order pending confirmation",
      links: [
        {
          label: "Event Details",
          url: "https://deeplearningindaba.com/2026/indabax-nigeria/"
        }
      ]
    }
  ];

  // 5 Featured Research Projects ordered by research focus (Embodied AI & Efficient Robot Learning first)
  const featuredProjects: Project[] = [
    {
      id: "openvla",
      projectType: "Independent research",
      title: "Layer-Selective Adaptation of OpenVLA",
      year: "September 2026–present",
      status: "Ongoing research",
      description: "Investigating whether selectively adapting transformer layers in OpenVLA-7B can improve generalisation compared with uniform LoRA adaptation under comparable trainable-parameter budgets. Developed a layer-selection method based on Maximum Mean Discrepancy (MMD) and evaluated its stability across 50 resampled datasets on LIBERO-Object manipulation tasks. Baseline training pipelines and exploratory smoke-test workflows were established on Kaggle GPUs; the downstream policy comparison is ongoing.",
      tools: ["Python", "PyTorch", "OpenVLA", "LoRA", "MMD", "LIBERO", "Hugging Face Transformers"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/openvla-mmd-selective-lora",
          isGitHub: true
        }
      ],
      galleryId: "openvla"
    },
    {
      id: "lightweight-vla",
      projectType: "Collaborative research, ML Collective Africa",
      title: "Lightweight Vision-Language-Action Models",
      status: "Ongoing research / Preliminary evaluation",
      description: "Investigating whether compact visual and linguistic representations can support reliable robotic action without relying on a large vision-language backbone. Our current approach combines object-centric visual features, CLIP language representations, lightweight multimodal fusion and a flow-based action expert. Implemented a prototype and conducted preliminary closed-loop evaluations in LIBERO. Current investigations concern task success, visual grounding, grasp reliability and the relationship between observations and action generation.",
      tools: ["Python", "PyTorch", "YOLO", "CLIP", "Flow Matching", "LIBERO", "Robot Learning"],
      links: [
        {
          label: "ML Collective Africa",
          url: "https://mlcollective.org/wiki/mlc-africa/"
        }
      ],
      galleryId: "lightweight-vla"
    },
    {
      id: "vlm-occluded-ped-trajectory",
      projectType: "Ongoing research",
      title: "Vision-Language Models for Occluded Pedestrian Trajectory Prediction",
      status: "Dataset preparation and preliminary experimentation",
      description: "Investigating whether contextual information from vision-language models can improve pedestrian trajectory prediction when visual observations are incomplete due to occlusion. The research uses the PIE pedestrian dataset to construct occlusion-aware observation and prediction sequences and investigate the contribution of visual and semantic context to pedestrian movement forecasting.",
      tools: ["Python", "PyTorch", "Vision-Language Models", "Computer Vision", "PIE Dataset", "Trajectory Forecasting"],
      galleryId: "vlm-occluded-ped-trajectory"
    },
    {
      id: "nav2",
      projectType: "Research, AEIRG",
      title: "Nav2 Planner Benchmarking for Urban Emergency Navigation",
      year: "2026",
      status: "Accepted conference paper (IEEE NIGERCON 2026)",
      description: "Benchmarked five ROS 2 Nav2 path-planning algorithms on an extracted urban road network around Minna General Hospital. Set up simulation runs, analysed experimental trajectory and planning outputs, and authored the results section of the resulting IEEE NIGERCON 2026 conference paper.",
      tools: ["ROS 2", "Nav2", "Gazebo", "Python"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/ros2-nav2-comparative-evaluation-of-path-planners",
          isGitHub: true
        },
        {
          label: "Manuscript",
          url: "https://drive.google.com/file/d/1PxA1xBetfCNftygb3TLmltafws0BBiN5/view?usp=drive_link"
        },
        {
          label: "Publication [C1]",
          url: "#publication-c1",
          targetId: "publication-c1"
        }
      ],
      galleryId: "nav2"
    },
    {
      id: "road-anomaly-detection",
      projectType: "Computer vision research",
      title: "Road Anomaly Detection",
      year: "2025",
      description: "Multi-class road anomaly detection pipeline using YOLOv10-M. Curated and harmonised 6,203 annotated images across three public datasets, resolving bounding box conversions and class label remapping. Conducted a five-setting learning-rate study; achieved validation mAP@0.5 of 0.611 and test mAP@0.5 of 0.606, with error analysis examining detection difficulties on thin, elongated road cracks.",
      tools: ["Python", "PyTorch", "Ultralytics YOLOv10", "OpenCV"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/yolov10-road-anomaly-detection",
          isGitHub: true
        }
      ],
      galleryId: "road-anomaly-detection"
    }
  ];

  // Other Selected Projects
  const otherSelectedProjects: Project[] = [
    {
      id: "ur3-teleoperation",
      title: "UR3e Teleoperation",
      year: "May 2026",
      description: "Three-node ROS 2 pipeline mapping camera-tracked hand displacement to Cartesian commands for a simulated UR3e robot arm in Gazebo, incorporating depth estimation, hand gesture input and exponential moving average (EMA) smoothing.",
      tools: ["ROS 2", "Python", "MediaPipe", "OpenCV", "Gazebo"],
      links: [
        {
          label: "GitHub: ROS 2 Workspace",
          url: "https://github.com/HonourObed/edgemind_ws",
          isGitHub: true
        }
      ],
      galleryId: "ur3-teleoperation"
    },
    {
      id: "f1tenth",
      title: "F1TENTH Autonomous Navigation",
      year: "2026",
      description: "Autonomous navigation stack implementing Follow-the-Gap local obstacle avoidance, Pure Pursuit path tracking, command-level safety filtering, steering-dependent velocity regulation and reverse-arc recovery routines, evaluated in simulation.",
      tools: ["ROS 2", "Python", "Pure Pursuit", "Ackermann Kinematics"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/F1Tenth-AuR-Nav",
          isGitHub: true
        }
      ],
      galleryId: "f1tenth"
    },
    {
      id: "materna-ai",
      title: "MaternaAI",
      year: "June–July 2026",
      description: "Built a maternal-health risk prediction application combining an XGBoost model, Flask inference API and React interface for patient records and results. Integrates SHAP feature importance explanations to interpret risk predictions.",
      tools: ["Python", "Flask", "XGBoost", "SHAP", "React", "TypeScript"],
      links: [
        {
          label: "GitHub: Frontend",
          url: "https://github.com/SamuelAbolarinwa/MaternaAi-UI",
          isGitHub: true
        },
        {
          label: "GitHub: API",
          url: "https://github.com/SamuelAbolarinwa/MaternaAI",
          isGitHub: true
        }
      ],
      galleryId: "materna-ai"
    },
    {
      id: "esp32-arm",
      title: "ESP32 Robotic Arm with Teach-and-Repeat Control",
      year: "2024",
      description: "Designed and implemented the firmware architecture for an assembled robotic arm kit: built wireless browser-based joint control, timed motion sequence recording and replay with persistent non-volatile storage, and ultrasonic distance-based selection of stored routines.",
      tools: ["ESP32", "C++", "FreeRTOS", "Web Server"],
      galleryId: "esp32-arm"
    }
  ];

  // Secondary Technical Projects (Preserved under disclosure)
  const secondaryTechnicalProjects: Project[] = [
    {
      title: "EV Battery Thermal Management Simulation",
      year: "2025",
      description: "Mechatronic simulation in MATLAB App Designer modelling a BLDC coolant pump with deadband, Steinhart-Hart thermistor approximation and convective heat transfer across a 90-cell pack with real-time 3D thermal visualisation.",
      tools: ["MATLAB", "App Designer"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/Battery-Thermal-Mechanic",
          isGitHub: true
        }
      ]
    },
    {
      title: "Active Quarter-Car Suspension Control System Design",
      year: "2024",
      description: "Dynamic quarter-car suspension modelling in MATLAB and Simulink, deriving transfer functions and comparing classical Ziegler-Nichols PID against Internal Model Control (IMC) for disturbance rejection and stability margins.",
      tools: ["MATLAB", "Simulink", "Control System Toolbox"]
    },
    {
      title: "Voice-Controlled Navigation System with PRM Planning",
      year: "2025",
      award: "First Runner-Up, FUTMinna MATLAB Challenge (2025)",
      description: "Autonomous navigation workflow combining an MFCC feature extraction and k-NN classifier module for spoken commands with Probabilistic Roadmap path planning and Pure Pursuit tracking on occupancy maps.",
      tools: ["MATLAB", "Simulink", "App Designer"]
    },
    {
      title: "Transfer Learning for Object Classification with OOD Rejection",
      year: "2025",
      description: "MobileNetV2 image classification with an epistemic prediction-margin heuristic (>0.7) for rejecting out-of-distribution inputs, deployed as a lightweight Flask web service.",
      tools: ["Python", "TensorFlow/Keras", "Flask"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/SamuelAbolarinwa/Simple-Image-Classifier",
          isGitHub: true
        }
      ]
    }
  ];

  // Leadership, Community & Teaching
  const communityRoles: CommunityRole[] = [
    {
      id: "global-soft-robotics-day-2026",
      role: "Vice Chair",
      organization: "IEEE Robotics and Automation Society Student Branch, FUT Minna",
      period: "October 2026–present",
      featuredActivity: "IEEE RAS Global Soft Robotics Day 2026",
      eventDate: "20 November 2026",
      roleLabel: "Local Event Lead and Host",
      activity: "As Vice Chair of the IEEE Robotics and Automation Society Student Branch at FUT Minna, I led the organisation and hosted our university's local hub of Global Soft Robotics Day 2026, an international initiative of the IEEE RAS Soft Robotics Technical Committee. The event attracted 129 registrations. We connected remotely to the international soft robotics debate hosted at EPFL, Switzerland, featuring Perla Maiolino, Buse Aktaş and Jonas Jørgensen, with Josie Hughes as moderator. Our local programme also included two introductory technical talks on soft robotics delivered by Obed Honour and Peter Apeh, organised to introduce students to soft robotics and provide exposure to developments in the international robotics research community.",
      stats: [
        "129 registrations",
        "2 local technical speakers",
        "1 international debate session"
      ],
      galleryId: "global-soft-robotics-day-2026"
    },
    {
      role: "Technical Lead",
      organization: "IEEE Robotics and Automation Society Student Branch, FUT Minna",
      period: "July 2026–October 2026",
      activity: "Led practical training during the September 2026 ROS 2 crash course, covering environment setup, simulated robots, RViz2 and Gazebo integration; supported introductory and concluding sessions.",
      galleryId: "ras-ros2"
    },
    {
      role: "Robotics Focus Group Leader",
      organization: "ML Collective Africa",
      period: "July 2026–present",
      activity: "Leading an ongoing collaborative robotics research focus group across African institutions and independent researchers."
    },
    {
      role: "Software and AI Track Lead",
      organization: "Summer with DOME",
      period: "August 2026",
      activity: "Taught Google Teachable Machine and MIT RAISE Playground during the 12–26 August programme; guided student classifier-based projects, including selected hand-sign recognition systems with spoken output.",
      galleryId: "summer-with-dome"
    },
    {
      role: "Assistant Technical Lead",
      organization: "MATLAB Student Community, FUT Minna",
      period: "2026–present",
      activity: "Supporting community workshops, student mentoring and computational curriculum delivery."
    },
    {
      role: "Hands-On Practical Outreach Coordinator",
      organization: "WAAW Foundation, FUTMinna Chapter",
      period: "2026–present",
      activity: "Coordinating hands-on STEM education and practical technical workshops for African women and girls.",
      galleryId: "stem-outreach"
    },
    {
      role: "Founding Member",
      organization: "Nigerian Institute of Electrical and Electronic Engineers (NIEEE) Student Chapter, FUT Minna",
      period: "2025–present",
      activity: "Participating in founding initiatives and student technical development activities."
    },
    {
      role: "Co-Founder and CTO",
      organization: "Edukrest Limited",
      period: "Secondary industry role",
      activity: "Technical leadership for an AI-powered educational technology platform."
    }
  ];

  const scholarshipsAndAwards: AwardItem[] = [
    {
      title: "PTDF In-Country Scholarship",
      organization: "Petroleum Technology Development Fund"
    },
    {
      title: "Federal Government Scholarship",
      organization: "Federal Scholarship Board of Nigeria"
    },
    {
      title: "Guinness Nigeria Foundation Scholarship",
      organization: "Guinness Nigeria"
    },
    {
      title: "Chevron Nigeria Technical Scholarship",
      organization: "Chevron Nigeria Limited"
    },
    {
      title: "Vice-Chancellor's Commendation Letter",
      organization: "Federal University of Technology, Minna",
      details: "Commended by the Vice-Chancellor for maintaining a perfect CGPA at 100 Level."
    },
    {
      title: "First Runner-Up, FUTMinna MATLAB Challenge",
      organization: "MathWorks & FUTMinna MATLAB Community",
      year: "2025"
    },
    {
      title: "Third Runner-Up, Nigeria AI Hackathon (Regional)",
      organization: "Deep Funding / AI-Nigeria",
      year: "2025",
      details: "Awarded for YieldPlus AI, a multimodal agricultural advisory platform, at the North-Central Regional Contest, FUT Minna (10–11 November 2025).",
      certificateUrl: "https://drive.google.com/file/d/1CNEHPXFfGf33M00aoltBJ9M0bt8ci0g0/view?usp=drive_link",
      certificateLabel: "Participation Certificate"
    },
    {
      title: "Climate Change AI Virtual Summer School 2026 - completed requirements",
      organization: "Climate Change AI",
      year: "2026",
      details: "Completed intensive virtual summer school programme (20 July–22 August 2026) fulfilling foundational and sectoral coursework requirements (~30+ hours).",
      certificateUrl: "https://drive.google.com/file/d/1HnyJjlGt-4ojVLnYWxC6vvcrDSqen6wg/view?usp=sharing",
      certificateLabel: "Certificate"
    }
  ];

  // News items in reverse chronological order with optional internal links
  const newsItems: NewsItem[] = [
    {
      date: "November 2026",
      description: "Led the organisation and hosted the FUT Minna hub of IEEE RAS Global Soft Robotics Day 2026, which attracted 129 registrations.",
      targetId: "global-soft-robotics-day-2026",
      linkLabel: "Event details"
    },
    {
      date: "November 2026",
      description: "Our paper on comparative evaluation of Nav2 path-planning algorithms for autonomous emergency-response navigation was presented at IEEE NIGERCON 2026 by a co-author.",
      targetId: "publication-c1",
      linkLabel: "Publication [C1]"
    },
    {
      date: "October 2026",
      description: "Appointed Vice Chair of the IEEE Robotics and Automation Society Student Branch at FUT Minna.",
      targetId: "community",
      linkLabel: "Leadership"
    },
    {
      date: "September 2026",
      description: "Led practical training during the IEEE RAS FUT Minna ROS 2 crash course covering Gazebo, RViz2 and node pipelines."
    },
    {
      date: "September 2026",
      description: "Began research on layer-selective adaptation of OpenVLA using MMD layer scoring on LIBERO-Object.",
      targetId: "project-openvla",
      linkLabel: "Project"
    },
    {
      date: "August 2026",
      description: "Our co-authored poster on adaptive low-light enhancement for road anomaly detection was presented at Deep Learning Indaba 2026 by Obed Honour Eje.",
      targetId: "poster-p2",
      linkLabel: "Poster [P2]"
    },
    {
      date: "August 2026",
      description: "Served as Software and AI Track Lead for the Summer with DOME programme (12–26 August), guiding students in applied AI classifiers."
    },
    {
      date: "July 2026",
      description: "Appointed Robotics Focus Group Leader within ML Collective Africa."
    },
    {
      date: "May 2026",
      description: "Our co-authored poster on road anomaly detection research was presented at IndabaX Nigeria 2026, University of Ibadan.",
      targetId: "poster-p1",
      linkLabel: "Poster [P1]"
    },
    {
      date: "May 2026",
      description: "Joined the Advanced Engineering Innovation Research Group (AEIRG) as an Undergraduate Research Intern under Dr Taliha Abiodun Folorunso and Dr Jibril Abdullahi Bala."
    },
    {
      date: "2026",
      description: "Co-authored paper \"Comparative Evaluation of Nav2 Path-Planning Algorithms for Autonomous Emergency-Response Navigation on a Real Nigerian Urban Road Network\" accepted for publication at IEEE NIGERCON 2026.",
      targetId: "publication-c1",
      linkLabel: "Publication [C1]"
    },
    {
      date: "2026",
      description: "Completed requirements for the Climate Change AI Virtual Summer School 2026 (20 July–22 August 2026)."
    },
    {
      date: "2025",
      description: "Awarded First Runner-Up in the FUTMinna MATLAB Challenge."
    },
    {
      date: "2025",
      description: "Awarded Third Runner-Up in the Nigeria AI Hackathon (Regional), Deep Funding, for YieldPlus AI."
    },
    {
      date: "2024",
      description: "Joined the Green Wireless Networking (GWIN) Research Group under Prof. Elizabeth Onwuka and Dr Michael David."
    }
  ];

  // 5 primary recent news items for compact updates block
  const recentNews = newsItems.slice(0, 5);
  const olderNews = newsItems.slice(5);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "News", id: "news" },
    { label: "Experience", id: "experience" },
    { label: "Publications", id: "publications" },
    { label: "Projects", id: "projects" },
    { label: "Leadership", id: "community" },
    { label: "Honours", id: "honours" }
  ];

  const renderProfileIcon = (kind: ProfileLink['kind']) => {
    switch (kind) {
      case 'email':
        return <Mail className="w-4 h-4 shrink-0 text-[#8B1E3F]" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4 shrink-0 text-[#8B1E3F]" />;
      case 'github':
        return <Github className="w-4 h-4 shrink-0 text-[#8B1E3F]" />;
      case 'scholar':
        return <GraduationCap className="w-4 h-4 shrink-0 text-[#8B1E3F]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#222220] selection:bg-[#8B1E3F]/15 selection:text-[#8B1E3F]">
      
      {/* Sticky Masthead Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E5E4E0] select-none h-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <a 
            href="#about"
            onClick={(e) => handleScroll(e, 'about')}
            className="text-base sm:text-[17px] font-semibold text-[#8B1E3F] hover:text-[#5E122A] transition-colors focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
          >
            Homepage
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-x-6 text-[15px] font-medium" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a 
                key={link.id}
                href={`#${link.id}`} 
                onClick={(e) => handleScroll(e, link.id)}
                className="text-[#55544F] hover:text-[#8B1E3F] transition-colors py-1 focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#8B1E3F] hover:text-[#222220] focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        {mobileMenuOpen && (
          <nav 
            id="mobile-nav"
            className="lg:hidden border-t border-[#E5E4E0] bg-[#FAFAF8] px-6 py-4 space-y-3 shadow-md" 
            aria-label="Mobile Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleScroll(e, link.id)}
                className="block text-base font-medium text-[#55544F] hover:text-[#8B1E3F] transition-colors py-1 focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Main Page Shell: Fixed Desktop Identity Column beside Scrolling Document */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="lg:flex lg:gap-14 items-start">
          
          {/* ========================================================
              LEFT COLUMN: Fixed Desktop Identity Sidebar (Normal Flow on Mobile/Tablet)
             ======================================================== */}
          <aside className="lg:w-[260px] lg:shrink-0 mb-10 lg:mb-0">
            
            {/* Desktop Fixed Shell (Becomes static in normal flow on mobile/tablet) */}
            <div className="lg:fixed lg:top-24 lg:w-[260px] lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto no-scrollbar space-y-5">
              
              {/* Desktop Profile Layout */}
              <div className="hidden lg:block text-center space-y-4">
                {/* Circular Portrait with thin burgundy ring & restrained hover */}
                <div className="flex justify-center">
                  <div className="portrait-ring relative select-none">
                    <div className="w-36 h-36 rounded-full overflow-hidden bg-[#F0EFEB] portrait-interactive cursor-default">
                      <img 
                        id="profile-picture"
                        src={profileImg}
                        alt="Samuel Ayomide Abolarinwa portrait"
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>

                {/* Name & Plain Subtitle */}
                <div className="space-y-1">
                  <h1 className="text-xl font-bold text-[#222220] tracking-tight leading-tight">
                    Samuel Ayomide Abolarinwa
                  </h1>
                  <p className="text-[13.5px] text-[#666560] leading-snug">
                    Mechatronics Engineering student | Robotics & AI
                  </p>
                </div>

                {/* Left-Aligned Contact Block Balanced as a Centred Unit */}
                <div className="pt-3 border-t border-[#E5E4E0] w-fit mx-auto text-left space-y-2.5 text-[14px]">
                  <div className="flex items-center gap-2.5 text-[#55544F]">
                    <MapPin className="w-4 h-4 shrink-0 text-[#8B1E3F]" />
                    <span>Nigeria</span>
                  </div>
                  {activeProfileLinks.map((link) => (
                    <a
                      key={link.id}
                      id={link.id}
                      href={link.url}
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2.5 text-[#55544F] hover:text-[#8B1E3F] transition-colors focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs py-0.5"
                    >
                      {renderProfileIcon(link.kind)}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile / Tablet Compact Profile Layout */}
              <div className="block lg:hidden space-y-4">
                <div className="flex items-center gap-4">
                  <div className="portrait-ring shrink-0">
                    <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#F0EFEB]">
                      <img 
                        src={profileImg}
                        alt="Samuel Ayomide Abolarinwa portrait"
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h1 className="text-xl sm:text-2xl font-bold text-[#222220] tracking-tight leading-tight">
                      Samuel Ayomide Abolarinwa
                    </h1>
                    <p className="text-sm text-[#666560] leading-snug">
                      Mechatronics Engineering student | Robotics & AI
                    </p>
                  </div>
                </div>

                {/* Left-Aligned Contact Row for Mobile */}
                <div className="pt-2 border-t border-[#E5E4E0] flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#55544F]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 shrink-0 text-[#8B1E3F]" />
                    <span>Nigeria</span>
                  </div>
                  {activeProfileLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-1.5 hover:text-[#8B1E3F] transition-colors"
                    >
                      {renderProfileIcon(link.kind)}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>

            </div>

          </aside>

          {/* ========================================================
              RIGHT COLUMN: Main Scrolling Document
             ======================================================== */}
          <main className="flex-1 min-w-0 max-w-[840px] space-y-14 lg:space-y-16">
            
            {/* 1. ABOUT ME */}
            <section id="about" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                About Me
              </h2>
              <hr className="mb-5 border-[#E5E4E0]" />

              {/* Natural opening copy */}
              <div className="space-y-4 text-[17px] sm:text-[18px] text-[#222220] leading-relaxed">
                <p>
                  Hi! I'm Samuel Ayomide Abolarinwa, a final-year Mechatronics Engineering student at the Federal University of Technology, Minna, Nigeria.
                </p>
                <p>
                  My research interests are in embodied AI, robot learning and intelligent control. I am particularly interested in efficient robot generalisation: how robots can acquire skills and combine what they have previously learnt to perform unfamiliar tasks. My current research explores vision-language-action models, multimodal representation learning and computationally efficient learning and adaptation.
                </p>
                <p>
                  I am an undergraduate research intern at the{" "}
                  <a
                    href="https://aeirg.com.ng/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 transition-colors focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                  >
                    Advanced Engineering Innovation Research Group (AEIRG)
                  </a>{" "}
                  and an undergraduate research assistant at the Green Wireless Networking (GWIN) Research Group. I also lead the Robotics Focus Group at{" "}
                  <a
                    href="https://mlcollective.org/wiki/mlc-africa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 transition-colors focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                  >
                    ML Collective Africa
                  </a>.
                </p>
                <p>
                  Alongside my research, I serve as Vice Chair of the IEEE Robotics and Automation Society Student Branch at FUT Minna, where I contribute to technical training and community development.
                </p>
              </div>
            </section>

            {/* 2. NEWS */}
            <section id="news" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                News
              </h2>
              <hr className="mb-5 border-[#E5E4E0]" />

              <div className="space-y-3.5">
                {recentNews.map((news, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4 text-[16px] sm:text-[17px]">
                    <span className="text-sm font-medium text-[#5E5D58] pt-0.5 select-none shrink-0">
                      {news.date}
                    </span>
                    <span className="text-[#222220] leading-relaxed">
                      {news.description}
                      {news.targetId && (
                        <>
                          {" "}
                          <a
                            href={`#${news.targetId}`}
                            onClick={(e) => handleScroll(e, news.targetId!)}
                            className="text-sm font-medium text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 transition-colors whitespace-nowrap focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                          >
                            [{news.linkLabel || "Details"}]
                          </a>
                        </>
                      )}
                    </span>
                  </div>
                ))}

                {/* Accessible Disclosure for Older News Items */}
                {olderNews.length > 0 && (
                  <div className="pt-2">
                    {showAllNews && (
                      <div id="older-updates" className="space-y-3.5 pt-2 pb-3 border-t border-[#E5E4E0] mt-2">
                        {olderNews.map((news, idx) => (
                          <div key={idx} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4 text-[16px] sm:text-[17px]">
                            <span className="text-sm font-medium text-[#5E5D58] pt-0.5 select-none shrink-0">
                              {news.date}
                            </span>
                            <span className="text-[#222220] leading-relaxed">
                              {news.description}
                              {news.targetId && (
                                <>
                                  {" "}
                                  <a
                                    href={`#${news.targetId}`}
                                    onClick={(e) => handleScroll(e, news.targetId!)}
                                    className="text-sm font-medium text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 transition-colors whitespace-nowrap focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                                  >
                                    [{news.linkLabel || "Details"}]
                                  </a>
                                </>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowAllNews(!showAllNews)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B1E3F] hover:text-[#5E122A] transition-colors py-1 cursor-pointer focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                      aria-expanded={showAllNews}
                      aria-controls="older-updates"
                    >
                      <span>{showAllNews ? "Show fewer updates" : `More updates (${olderNews.length})`}</span>
                      {showAllNews ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* 3. RESEARCH & EXPERIENCE */}
            <section id="experience" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Research & Experience
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              <div className="space-y-8">
                {/* Compact Education Entry */}
                <div className="border-l-2 border-[#8B1E3F] pl-4 py-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                    <h3 className="font-bold text-lg text-[#222220]">
                      {education.institution}
                    </h3>
                    <span className="text-sm font-medium text-[#73726C] shrink-0 select-none">
                      {education.period}
                    </span>
                  </div>
                  <div className="text-base font-medium text-[#8B1E3F] mb-1">
                    {education.degree} &middot; <span className="text-[#55544F] font-normal">{education.location}</span>
                  </div>
                  <div className="text-sm text-[#55544F]">
                    <span className="font-semibold text-[#222220]">{education.standing}</span>
                  </div>
                </div>

                {/* Research Internships and Assistantships */}
                {researchExperiences.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-[#8B1E3F]/80 pl-4 py-0.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                      <h3 className="font-bold text-lg text-[#222220]">
                        {exp.siteUrl ? (
                          <a 
                            href={exp.siteUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-[#8B1E3F] transition-colors inline-flex items-center gap-1 group focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                          >
                            <span>{exp.institution}</span>
                            <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity text-[#8B1E3F]" />
                          </a>
                        ) : (
                          exp.institution
                        )}
                      </h3>
                      <span className="text-sm font-medium text-[#73726C] shrink-0 select-none">
                        {exp.period}
                      </span>
                    </div>

                    <div className="text-base font-medium text-[#8B1E3F] mb-1">
                      {exp.role} &middot; <span className="text-[#55544F] font-normal">{exp.location}</span>
                    </div>

                    <div className="text-sm text-[#55544F] mb-2.5">
                      Supervisors: <span className="text-[#222220] font-medium">{exp.supervisors}</span>
                    </div>

                    <ul className="space-y-2 text-[16px] text-[#222220] leading-relaxed list-disc list-inside">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="pl-1">
                          <span className="-ml-1">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. PUBLICATIONS */}
            <section id="publications" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Publications
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              <div className="space-y-6">
                {publications.map((pub) => (
                  <div key={pub.id} id={`publication-${pub.id.toLowerCase()}`} className="flex items-start gap-3.5 scroll-mt-24">
                    {/* Small entry identifier label [C1] */}
                    <span className="font-mono text-xs font-bold text-[#8B1E3F] bg-[#8B1E3F]/10 border border-[#8B1E3F]/20 px-2 py-0.5 rounded-xs select-none shrink-0 mt-1">
                      [{pub.id}]
                    </span>

                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-bold text-[17px] sm:text-[18px] text-[#222220] leading-snug">
                        "{pub.title}"
                      </h3>

                      {/* Author list with Samuel emphasized */}
                      {pub.authors && pub.authors.length > 0 && (
                        <p className="text-[15px] sm:text-[16px] text-[#44433E]">
                          {pub.authors.map((author, aIdx) => (
                            <React.Fragment key={aIdx}>
                              {aIdx > 0 && (aIdx === pub.authors!.length - 1 ? ', and ' : ', ')}
                              {author.isAuthor ? (
                                <strong className="font-semibold text-[#222220] underline decoration-[#8B1E3F]/40 underline-offset-2">
                                  {author.name}
                                </strong>
                              ) : (
                                <span>{author.name}</span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-2 text-sm text-[#5E5D58]">
                        <span className="font-medium text-[#8B1E3F]">{pub.venue}</span>
                        <span>&middot;</span>
                        <span>{pub.publicationDate || pub.year}</span>
                        <span>&middot;</span>
                        <span className="italic text-[#44433E]">{pub.status}</span>
                        {pub.doi && (
                          <>
                            <span>&middot;</span>
                            <span className="font-mono text-xs text-[#44433E]">DOI: {pub.doi}</span>
                          </>
                        )}
                      </div>

                      {pub.notes && (
                        <p className="text-sm text-[#5E5D58] italic">
                          {pub.notes}
                        </p>
                      )}

                      {/* Action Links (plus optional IEEE Xplore once published) */}
                      {((pub.links && pub.links.length > 0) || pub.ieeeXploreUrl) && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pt-1">
                          {pub.ieeeXploreUrl && (
                            <a
                              href={pub.ieeeXploreUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                            >
                              <span>IEEE Xplore</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            </a>
                          )}
                          {pub.links?.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                            >
                              {link.isGitHub && <Github className="w-4 h-4 shrink-0" />}
                              <span>{link.label}</span>
                              {!link.isGitHub && <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. POSTERS & PRESENTATIONS */}
            <section id="posters" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Posters & Presentations
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              <div className="space-y-6">
                {posters.map((pub) => (
                  <div key={pub.id} id={`poster-${pub.id.toLowerCase()}`} className="flex items-start gap-3.5 scroll-mt-24">
                    {/* Small entry identifier label [P2], [P1] */}
                    <span className="font-mono text-xs font-bold text-[#8B1E3F] bg-[#8B1E3F]/10 border border-[#8B1E3F]/20 px-2 py-0.5 rounded-xs select-none shrink-0 mt-1">
                      [{pub.id}]
                    </span>

                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-bold text-[17px] sm:text-[18px] text-[#222220] leading-snug">
                        {pub.isDescriptiveTitle ? (
                          <span>{pub.title}</span>
                        ) : (
                          `"${pub.title}"`
                        )}
                      </h3>

                      {/* Author list with Samuel emphasized */}
                      {pub.authors && pub.authors.length > 0 && (
                        <p className="text-[15px] sm:text-[16px] text-[#44433E]">
                          {pub.authors.map((author, aIdx) => (
                            <React.Fragment key={aIdx}>
                              {aIdx > 0 && (aIdx === pub.authors!.length - 1 ? ', and ' : ', ')}
                              {author.isAuthor ? (
                                <strong className="font-semibold text-[#222220] underline decoration-[#8B1E3F]/40 underline-offset-2">
                                  {author.name}
                                </strong>
                              ) : (
                                <span>{author.name}</span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-2 text-sm text-[#73726C]">
                        <span className="font-medium text-[#8B1E3F]">{pub.venue}</span>
                        <span>&middot;</span>
                        <span>{pub.year}</span>
                        <span>&middot;</span>
                        <span className="italic text-[#55544F]">{pub.status}</span>
                      </div>

                      {pub.notes && (
                        <p className="text-sm text-[#666560] italic">
                          {pub.notes}
                        </p>
                      )}

                      {/* Links for poster presentations */}
                      {pub.links && pub.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pt-1">
                          {pub.links.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium transition-colors inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. SELECTED RESEARCH & PROJECTS */}
            <section id="projects" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Selected Research & Projects
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              {/* 5 Featured Prominent Research Projects */}
              <div className="space-y-6 mb-10">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#5E5D58]">
                  Featured Research
                </h3>

                <div className="space-y-8">
                  {featuredProjects.map((project, idx) => (
                    <div
                      key={project.id || idx}
                      id={project.id ? `project-${project.id}` : undefined}
                      className="border-l-2 border-[#8B1E3F] pl-4 py-1 scroll-mt-24"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h4 className="font-bold text-[19px] text-[#222220] leading-snug">
                          <span>{project.title}</span>
                        </h4>
                        {project.year && (
                          <span className="text-sm font-medium text-[#5E5D58] shrink-0 select-none">
                            {project.year}
                          </span>
                        )}
                      </div>

                      {(project.projectType || project.status) && (
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-2">
                          {project.projectType && (
                            <span className="text-[#5E5D58] font-medium">
                              {project.projectType}
                            </span>
                          )}
                          {project.projectType && project.status && (
                            <span className="text-[#999893]">&middot;</span>
                          )}
                          {project.status && (
                            <span className="font-medium text-[#8B1E3F]">
                              {project.status}
                            </span>
                          )}
                        </div>
                      )}

                      <p className="text-[16px] text-[#222220] leading-relaxed mt-1 mb-2.5">
                        {project.description}
                      </p>

                      {/* Understated GitHub and Action Links */}
                      {project.links && project.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mb-2.5">
                          {project.links.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link.url}
                              onClick={link.targetId ? (e) => handleScroll(e, link.targetId!) : undefined}
                              target={link.targetId ? undefined : "_blank"}
                              rel={link.targetId ? undefined : "noopener noreferrer"}
                              className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                            >
                              {link.isGitHub && <Github className="w-4 h-4 shrink-0" />}
                              <span>{link.label}</span>
                              {!link.isGitHub && !link.targetId && <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />}
                            </a>
                          ))}
                        </div>
                      )}

                      {/* Secondary tools */}
                      <div className="text-sm text-[#5E5D58]">
                        <span className="font-medium text-[#73726C]">Tools:</span> {project.tools.join(" · ")}
                      </div>

                      {/* Embedded Project Visual Gallery */}
                      {project.galleryId && (
                        <Gallery id={project.galleryId} className="mt-3.5" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Other Selected Projects */}
              <div className="space-y-6 mb-8 pt-4 border-t border-[#E5E4E0]">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#73726C]">
                  Other Selected Projects
                </h3>

                <div className="space-y-8">
                  {otherSelectedProjects.map((project, idx) => (
                    <div key={idx} className="border-l border-[#E5E4E0] pl-4 py-0.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h4 className="font-bold text-[17px] text-[#222220]">
                          <span>{project.title}</span>
                        </h4>
                        <span className="text-sm font-medium text-[#73726C] shrink-0 select-none">
                          {project.year}
                        </span>
                      </div>

                      <p className="text-[16px] text-[#222220] leading-relaxed mt-1 mb-2.5">
                        {project.description}
                      </p>

                      {/* Understated Action Links */}
                      {project.links && project.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mb-2.5">
                          {project.links.map((link, lIdx) => (
                            <a
                              key={lIdx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                            >
                              {link.isGitHub && <Github className="w-4 h-4 shrink-0" />}
                              <span>{link.label}</span>
                              {!link.isGitHub && <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />}
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="text-sm text-[#5E5D58]">
                        <span className="font-medium text-[#73726C]">Tools:</span> {project.tools.join(" · ")}
                      </div>

                      {/* Embedded Project Visual Gallery */}
                      {project.galleryId && (
                        <Gallery id={project.galleryId} className="mt-3.5" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Secondary Technical Projects Disclosure */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowSecondaryProjects(!showSecondaryProjects)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E3F] hover:text-[#5E122A] transition-colors cursor-pointer select-none py-1 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                  aria-expanded={showSecondaryProjects}
                  aria-controls="secondary-projects"
                >
                  <span>{showSecondaryProjects ? "Hide Secondary Projects" : "Show Secondary Technical Projects"} ({secondaryTechnicalProjects.length})</span>
                  {showSecondaryProjects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showSecondaryProjects && (
                  <div id="secondary-projects" className="space-y-6 mt-4 pt-3 border-t border-[#E5E4E0]">
                    {secondaryTechnicalProjects.map((project, idx) => (
                      <div key={idx} className="border-l border-[#E5E4E0] pl-4 py-0.5">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                          <h4 className="font-bold text-[16px] text-[#222220]">
                            <span>{project.title}</span>
                          </h4>
                          <span className="text-sm font-medium text-[#73726C] shrink-0 select-none">
                            {project.year}
                          </span>
                        </div>

                        {project.award && (
                          <div className="text-sm font-medium text-[#8B1E3F] mb-1">
                            🏆 {project.award}
                          </div>
                        )}

                        <p className="text-[15px] text-[#222220] leading-relaxed mt-1 mb-2">
                          {project.description}
                        </p>

                        {/* Action Links */}
                        {project.links && project.links.length > 0 && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mb-2">
                            {project.links.map((link, lIdx) => (
                              <a
                                key={lIdx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 font-medium inline-flex items-center gap-1.5 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                              >
                                {link.isGitHub && <Github className="w-4 h-4 shrink-0" />}
                                <span>{link.label}</span>
                                {!link.isGitHub && <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />}
                              </a>
                            ))}
                          </div>
                        )}

                        <div className="text-sm text-[#5E5D58]">
                          <span className="font-medium text-[#73726C]">Tools:</span> {project.tools.join(" · ")}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 7. LEADERSHIP, COMMUNITY & TEACHING */}
            <section id="community" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Leadership, Community & Teaching
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              <div className="space-y-6">
                {communityRoles.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    id={item.id}
                    className={`pl-4 py-0.5 scroll-mt-24 ${item.featuredActivity ? "border-l-2 border-[#8B1E3F]" : "border-l border-[#E5E4E0]"}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                      <h3 className="font-bold text-[17px] text-[#222220]">
                        {item.role} &middot; <span className="font-medium text-[#8B1E3F]">{item.organization}</span>
                      </h3>
                      <span className="text-sm font-medium text-[#5E5D58] shrink-0 select-none">
                        {item.period}
                      </span>
                    </div>

                    {item.featuredActivity && (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[#44433E] mb-1.5">
                        <span className="text-[#222220] font-semibold">{item.featuredActivity}</span>
                        {item.roleLabel && (
                          <>
                            <span className="text-[#999893]">&middot;</span>
                            <span className="text-[#8B1E3F]">{item.roleLabel}</span>
                          </>
                        )}
                        {item.eventDate && (
                          <>
                            <span className="text-[#999893]">&middot;</span>
                            <span className="text-[#5E5D58]">{item.eventDate}</span>
                          </>
                        )}
                      </div>
                    )}

                    <p className="text-[16px] text-[#222220] leading-relaxed mb-1">
                      {item.activity}
                    </p>

                    {item.stats && item.stats.length > 0 && (
                      <div className="text-sm text-[#5E5D58] mt-1.5 mb-1 font-medium">
                        {item.stats.join(" · ")}
                      </div>
                    )}

                    {/* Embedded Activity Gallery */}
                    {item.galleryId && (
                      <Gallery id={item.galleryId} className="mt-3" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 8. HONOURS & CERTIFICATIONS */}
            <section id="honours" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#222220] tracking-tight mb-3">
                Honours & Certifications
              </h2>
              <hr className="mb-6 border-[#E5E4E0]" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                {scholarshipsAndAwards.map((item, idx) => (
                  <div key={idx} className="border-l border-[#E5E4E0] pl-3.5 py-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-[16px] text-[#222220]">
                        {item.title}
                      </h3>
                      {item.year && (
                        <span className="text-xs font-medium text-[#73726C] shrink-0">
                          {item.year}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#73726C]">
                      {item.organization}
                    </p>
                    {item.details && (
                      <p className="text-sm text-[#44433E] mt-1 leading-relaxed">
                        {item.details}
                      </p>
                    )}
                    {item.certificateUrl && (
                      <div className="mt-1.5">
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-[#8B1E3F] hover:text-[#5E122A] underline underline-offset-3 inline-flex items-center gap-1 focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none rounded-xs"
                        >
                          <span>[{item.certificateLabel || "Certificate"}]</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Footer inside the main document column */}
            <footer className="mt-14 lg:mt-20 pt-6 border-t border-[#E5E4E0] flex flex-col sm:flex-row items-center justify-between gap-y-3 text-sm text-[#73726C] select-none">
              <div>
                &copy; 2026 Samuel Ayomide Abolarinwa
              </div>
              <div>
                Federal University of Technology, Minna
              </div>
            </footer>

          </main>

        </div>
      </div>
    </div>
  );
}
