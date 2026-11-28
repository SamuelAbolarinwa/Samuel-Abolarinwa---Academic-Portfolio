# Media Maintenance & Gallery Guide

This guide explains how to manage activity photographs, diagrams, and project visuals in Samuel Ayomide Abolarinwa's academic portfolio.

---

## 1. Directory Structure & Current Gallery Placements

Media folders are organised under `src/assets/` into **Activity Galleries** and **Project Media**. Each folder corresponds to an existing project or community activity.

### Activity Galleries (`src/assets/galleries/`)

| Folder Path | Gallery Display Title | Portfolio Location |
| :--- | :--- | :--- |
| `src/assets/galleries/global-soft-robotics-day-2026/` | IEEE RAS Global Soft Robotics Day 2026 | Under **Leadership, Community & Teaching** &rarr; IEEE RAS Vice Chair |
| `src/assets/galleries/ras-ros2/` | IEEE RAS ROS 2 Crash Course Training | Under **Leadership, Community & Teaching** &rarr; IEEE RAS Technical Lead |
| `src/assets/galleries/summer-with-dome/` | Summer with DOME AI Track | Under **Leadership, Community & Teaching** &rarr; Summer with DOME Track Lead |
| `src/assets/galleries/stem-outreach/` | WAAW Foundation STEM Outreach | Under **Leadership, Community & Teaching** &rarr; WAAW Practical Outreach Coordinator |

*Note on unrendered activity folders:*
- `src/assets/galleries/conferences/` and `src/assets/galleries/robotics-projects/`: Preserved intact in Git with their `.gitkeep` files, but intentionally unrendered on the public page so no unverified or generic conference photos appear beside publication citations or general research leadership.

### Project Visuals (`src/assets/project-media/`)

| Folder Path | Display Title | Portfolio Location |
| :--- | :--- | :--- |
| `src/assets/project-media/openvla/` | OpenVLA Layer-Selective Adaptation | Beside **Featured Research** &rarr; OpenVLA project |
| `src/assets/project-media/lightweight-vla/` | Lightweight Vision-Language-Action Models | Beside **Featured Research** &rarr; Lightweight VLA project |
| `src/assets/project-media/vlm-occluded-ped-trajectory/` | VLM Occluded Pedestrian Trajectory Prediction | Beside **Featured Research** &rarr; Pedestrian Trajectory project |
| `src/assets/project-media/nav2/` | Nav2 Urban Emergency Benchmarking | Beside **Featured Research** &rarr; Nav2 path planning |
| `src/assets/project-media/road-anomaly-detection/` | YOLOv10 Road Anomaly Detection | Beside **Featured Research** &rarr; Road Anomaly Detection |
| `src/assets/project-media/ur3-teleoperation/` | UR3e Teleoperation System | Beside **Selected Projects** &rarr; UR3e Teleoperation |
| `src/assets/project-media/f1tenth/` | F1TENTH Autonomous Navigation | Beside **Selected Projects** &rarr; F1TENTH Navigation |
| `src/assets/project-media/materna-ai/` | MaternaAI Platform | Beside **Selected Projects** &rarr; MaternaAI |
| `src/assets/project-media/esp32-arm/` | ESP32 Robotic Arm Firmware | Beside **Selected Projects** &rarr; ESP32 Robotic Arm |

---

## 2. Slideshow Cycling, Pause Controls & Accessibility

- **Automatic Cycling:** Multi-image slideshows (galleries containing 2 or more images) cycle automatically at a calm 5-second interval.
- **Single-Image View:** If a folder contains only 1 image, it renders as a stable static image without carousel buttons or background timers.
- **Zero-Image Behaviour:** Folders with no real images remain completely hidden in normal production view.
- **Pause & Resume Controls:**
  - An accessible **Pause/Play** button is available on every multi-image carousel.
  - Cycling automatically pauses when the user hovers over the gallery with a pointer or moves keyboard focus into the gallery controls.
  - Cycling automatically pauses when the browser tab is hidden (`visibilitychange`) or when the gallery is scrolled offscreen (via `IntersectionObserver`), avoiding unnecessary background CPU and timer usage.
  - Under `prefers-reduced-motion: reduce`, automatic cycling defaults to **off** (paused) on initial render, while keeping manual navigation buttons active.

---

## 3. Supported Formats & Filename Ordering

- **Supported Formats:** JPG, JPEG, PNG, WebP, SVG (case-insensitive extensions: `.jpg`, `.JPG`, `.png`, etc.).
- **Ignored Files:** `.gitkeep`, `README.md`, text files, and non-image media.
- **Ordering:** Images are sorted naturally by filename prefix:
  - `01-practical-workshop-session.jpg`
  - `02-simulation-environment-rviz.png`
  - `03-hardware-validation-run.webp`
- **Fallback Alt Text:** The system automatically converts filenames like `01-ros2-session.jpg` into `Ros2 session` if custom alt text is not provided.

---

## 4. How to Add Authentic Media

1. Copy your real photographs, plots, or diagrams into the appropriate folder (e.g. `src/assets/galleries/ras-ros2/01-session.jpg`).
2. Build or start the project (`pnpm run build` or `pnpm run dev`).
3. **Automatic Precedence:** Any authentic image placed in a folder immediately replaces stock preview fallbacks for that gallery.
4. **Dimensions & Quality:** Export web-sized images roughly **1200–1600px** on the long edge (100–400 KB). Responsive containers preserve aspect ratios without destructive cropping.

---

## 5. Preview Stock Images & Local Preview Mode

For local layout validation before authentic photographs are provided, neutral stock images are isolated under `src/assets/preview-media/`.

- **Run preview development server:**
  ```bash
  pnpm run dev:preview
  ```
- **Build preview bundle:**
  ```bash
  pnpm run build:preview
  ```
- **Standard production build (default, previews OFF):**
  ```bash
  pnpm run build
  ```
  In standard production mode, no preview images or preview badges ever leak into public view.

### Stock Image Licences
All preview images are licensed under the free [Unsplash License](https://unsplash.com/license) for commercial and non-commercial use:
- `openvla`: Neutral robotic manipulation hand (Unsplash, `photo-1485827404703-89b55fcc595e`)
- `f1tenth`: Technical miniature vehicle platform (Unsplash, `photo-1558981403-c5f9899a28bc`)
- `nav2`: Urban grid mapping visual (GeoJango Maps)
- `road-anomaly-detection`: Road surface texture and cracks
- `ur3-teleoperation`: Articulated robotic arm
- `materna-ai`: Clinical analytics dashboard
- `esp32-arm`: Embedded microcontroller circuit board
- `ras-ros2`: Technical training workshop session
- `summer-with-dome`: Interactive classroom instruction
- `stem-outreach`: Collaborative STEM outreach workshop
