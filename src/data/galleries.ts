/**
 * Configuration and metadata registry for activity and project visual galleries.
 *
 * Folder mappings:
 * Activity Galleries:
 *   - src/assets/galleries/global-soft-robotics-day-2026/
 *   - src/assets/galleries/ras-ros2/
 *   - src/assets/galleries/summer-with-dome/
 *   - src/assets/galleries/stem-outreach/
 *   - src/assets/galleries/robotics-projects/
 *   - src/assets/galleries/conferences/
 *
 * Project Media:
 *   - src/assets/project-media/openvla/
 *   - src/assets/project-media/lightweight-vla/
 *   - src/assets/project-media/vlm-occluded-ped-trajectory/
 *   - src/assets/project-media/nav2/
 *   - src/assets/project-media/road-anomaly-detection/
 *   - src/assets/project-media/ur3-teleoperation/
 *   - src/assets/project-media/f1tenth/
 *   - src/assets/project-media/materna-ai/
 *   - src/assets/project-media/esp32-arm/
 */

export interface GalleryConfig {
  id: string;
  type: 'activity' | 'project';
  title: string;
  caption?: string;
}

export interface ImageMeta {
  alt?: string;
  caption?: string;
}

export interface GalleryItem {
  src: string;
  filename: string;
  alt: string;
  caption?: string;
  isPreview: boolean;
  type: 'activity' | 'project';
}

/**
 * Registry of known configured galleries.
 * Any new gallery can be registered here with an ID matching its subfolder.
 */
export const galleryConfigs: Record<string, GalleryConfig> = {
  // Activity Galleries
  'global-soft-robotics-day-2026': {
    id: 'global-soft-robotics-day-2026',
    type: 'activity',
    title: 'IEEE RAS Global Soft Robotics Day 2026 (FUT Minna Hub)',
    caption: 'Local hub hosting, technical talks by Obed Honour and Peter Apeh, and remote connection to the international soft robotics debate at EPFL.'
  },
  'ras-ros2': {
    id: 'ras-ros2',
    type: 'activity',
    title: 'IEEE RAS ROS 2 Crash Course Training',
    caption: 'Practical training on ROS 2, Gazebo simulation and node pipelines at FUT Minna.'
  },
  'summer-with-dome': {
    id: 'summer-with-dome',
    type: 'activity',
    title: 'Summer with DOME AI & Software Track',
    caption: 'Classroom instruction and mentoring on applied AI classifiers and interactive models.'
  },
  'stem-outreach': {
    id: 'stem-outreach',
    type: 'activity',
    title: 'WAAW Foundation STEM Outreach',
    caption: 'Hands-on practical technical workshops and STEM education for African women and girls.'
  },
  'robotics-projects': {
    id: 'robotics-projects',
    type: 'activity',
    title: 'Robotics Focus Group & Collaborative Research',
    caption: 'Collaborative robotics sessions and hardware/simulation development.'
  },
  'conferences': {
    id: 'conferences',
    type: 'activity',
    title: 'Academic Conferences & Poster Presentations',
    caption: 'Conference participation and poster dissemination at IndabaX Nigeria and Deep Learning Indaba.'
  },

  // Project Media
  'openvla': {
    id: 'openvla',
    type: 'project',
    title: 'OpenVLA Layer-Selective Adaptation Visuals',
    caption: 'Architecture diagrams, MMD layer-selection stability plots and experimental evaluation on LIBERO manipulation.'
  },
  'lightweight-vla': {
    id: 'lightweight-vla',
    type: 'project',
    title: 'Lightweight Vision-Language-Action Models Visuals',
    caption: 'Object-centric visual and CLIP language fusion architecture and preliminary LIBERO evaluations.'
  },
  'vlm-occluded-ped-trajectory': {
    id: 'vlm-occluded-ped-trajectory',
    type: 'project',
    title: 'VLM Occluded Pedestrian Trajectory Prediction Visuals',
    caption: 'Occlusion-aware PIE dataset sequences and pedestrian trajectory forecasting visualisations.'
  },
  'nav2': {
    id: 'nav2',
    type: 'project',
    title: 'Nav2 Urban Emergency Benchmarking Visuals',
    caption: 'Minna General Hospital urban road network mapping and path-planning trajectories.'
  },
  'road-anomaly-detection': {
    id: 'road-anomaly-detection',
    type: 'project',
    title: 'YOLOv10 Road Anomaly Detection Visuals',
    caption: 'Dataset curation, learning-rate study curves and detection results across road anomaly classes.'
  },
  'ur3-teleoperation': {
    id: 'ur3-teleoperation',
    type: 'project',
    title: 'UR3e Teleoperation System Visuals',
    caption: 'Hand-gesture tracking, Cartesian command pipeline and Gazebo simulation of the UR3e arm.'
  },
  'f1tenth': {
    id: 'f1tenth',
    type: 'project',
    title: 'F1TENTH Autonomous Navigation Visuals',
    caption: 'Simulation track, Follow-the-Gap obstacle avoidance and Pure Pursuit trajectory tracking.'
  },
  'materna-ai': {
    id: 'materna-ai',
    type: 'project',
    title: 'MaternaAI Platform Visuals',
    caption: 'Patient assessment interface, XGBoost risk classification and SHAP explanation dashboard.'
  },
  'esp32-arm': {
    id: 'esp32-arm',
    type: 'project',
    title: 'ESP32 Robotic Arm Firmware Visuals',
    caption: 'Wireless joint control interface, teach-and-repeat sequence recording and hardware assembly.'
  }
};

/**
 * Optional per-image metadata keyed by [galleryId][filename].
 */
export const imageMetadataRegistry: Record<string, Record<string, ImageMeta>> = {
  'ras-ros2': {
    '01-ros2-bootcamp-preview.jpg': {
      alt: 'Stock preview: Technical laboratory training session with computers',
      caption: 'Preview demonstration image (replace with workshop photograph)'
    },
    '02-simulation-workshop-preview.jpg': {
      alt: 'Stock preview: Robotics simulation session on dual monitors',
      caption: 'Preview demonstration image (replace with simulation photograph)'
    }
  },
  'summer-with-dome': {
    '01-classroom-instruction-preview.jpg': {
      alt: 'Stock preview: Interactive classroom instruction and coding workshop',
      caption: 'Preview demonstration image (replace with Summer with DOME photograph)'
    }
  },
  'stem-outreach': {
    '01-waaw-practical-training-preview.jpg': {
      alt: 'Stock preview: Collaborative STEM workshop and mentoring session',
      caption: 'Preview demonstration image (replace with outreach photograph)'
    }
  },
  'robotics-projects': {
    '01-robot-manipulation-preview.jpg': {
      alt: 'Stock preview: Robotic manipulation hardware development setup',
      caption: 'Preview demonstration image (replace with project photograph)'
    }
  },
  'conferences': {
    '01-indaba-presentation-preview.jpg': {
      alt: 'Stock preview: Academic poster presentation hall',
      caption: 'Preview demonstration image (replace with conference photograph)'
    }
  },
  'openvla': {
    '01-vla-architecture-preview.jpg': {
      alt: 'Stock preview: Machine learning computational visual placeholder',
      caption: 'Preview demonstration image (replace with OpenVLA diagram or plot)'
    }
  },
  'nav2': {
    '01-urban-mapping-preview.jpg': {
      alt: 'Stock preview: Urban grid mapping and trajectory planning visual',
      caption: 'Preview demonstration image (replace with Nav2 simulation screenshot)'
    }
  },
  'road-anomaly-detection': {
    '01-road-surface-preview.jpg': {
      alt: 'Stock preview: Asphalt road surface with texture and cracks',
      caption: 'Preview demonstration image (replace with YOLOv10 detection results)'
    }
  },
  'ur3-teleoperation': {
    '01-robotic-arm-preview.jpg': {
      alt: 'Stock preview: Articulated robotic arm in laboratory environment',
      caption: 'Preview demonstration image (replace with UR3e Gazebo screenshot)'
    }
  },
  'f1tenth': {
    '01-autonomous-racecar-preview.jpg': {
      alt: 'Stock preview: Miniature autonomous vehicle platform',
      caption: 'Preview demonstration image (replace with F1TENTH simulation plot)'
    }
  },
  'materna-ai': {
    '01-clinical-dashboard-preview.jpg': {
      alt: 'Stock preview: Medical dashboard and analytics interface',
      caption: 'Preview demonstration image (replace with MaternaAI UI screenshot)'
    }
  },
  'esp32-arm': {
    '01-embedded-arm-preview.jpg': {
      alt: 'Stock preview: Embedded microcontroller and robotic servomotor assembly',
      caption: 'Preview demonstration image (replace with ESP32 arm photograph)'
    }
  }
};
