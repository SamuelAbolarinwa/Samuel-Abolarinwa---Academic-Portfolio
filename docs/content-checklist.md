# Content, Media & Link Gap Checklist

This checklist tracks resolved sources, remaining factual gaps, citations, link verifications, and media inventory for Samuel Ayomide Abolarinwa's academic portfolio following the Prompt 05 revamp.

---

## 1. Profile & Presentation Layout (Prompt 05 Updates)

- [x] **Stationary Fixed Desktop Identity Column:**
  - Dedicated fixed desktop sidebar on `lg: 1024px+` viewports (`position: fixed`, stationary relative to viewport throughout document scroll).
  - Main document container reserves sidebar space (`lg:w-[260px] lg:shrink-0` with `lg:gap-14`) so content never passes beneath the profile.
  - Footer placed inside the main reading column, aligned with document text.
  - Normal document flow restored on mobile/tablet screens (<1024px).
- [x] **Borderless Profile:**
  - Enclosing card border, background box, and heavy shadow removed. Profile sits directly on the `#FAFAF8` background.
  - Centred circular portrait with thin burgundy ring (`#8B1E3F`), light gap, and restrained hover transition (`scale 1.04`).
  - Centred full name and plain subtitle (`Mechatronics Engineering student | Robotics & AI`).
  - Left-aligned list for Nigeria and contact links (`MapPin`, `Mail`, `Linkedin`, `Github`), balanced as a centred unit within the sidebar.
  - Visible CV button and mirror links removed from UI per Samuel's explicit preference.
- [x] **Typography & Colour Palette:**
  - Replaced Computer Modern serif with clean, readable sans-serif (`Source Sans 3` with robust system fallback).
  - Body text sized at ~18px desktop / ~16–17px mobile with line-height ~1.6.
  - Consistent burgundy accent (`#8B1E3F`) for links, selected headings, and identifiers. Quiet neutral rules (`#E5E4E0`).
  - Natural opening greeting in **About Me** without duplicate headlines.

---

## 2. Publications & Presentations (Factual Corrections)

- [x] **Attendance & Presentation Authorship Clarification:**
  - Confirmed: Samuel did not personally attend or deliver either poster presentation. Other co-authors presented the work.
  - Public wording strictly avoids personal presentation or travel claims.
- [x] **IEEE NIGERCON 2026 Paper [C1]:**
  - *Title:* "Comparative Evaluation of Nav2 Path-Planning Algorithms for Autonomous Emergency-Response Navigation on a Real Nigerian Urban Road Network"
  - *Status:* Accepted paper for publication; not yet published.
  - *Authors:* Obed Honour Eje, **Samuel Ayomide Abolarinwa**, Oluwatosin Kolade, Glory Bagai, and Jibril Abdullahi Bala.
  - *Verified Links:* [[Manuscript]](https://drive.google.com/file/d/1PxA1xBetfCNftygb3TLmltafws0BBiN5/view?usp=drive_link) &middot; [[GitHub]](https://github.com/SamuelAbolarinwa/ros2-nav2-comparative-evaluation-of-path-planners)
  - *Contribution:* Ran planner experiments, collated results and authored results section.
- [ ] **Future DOI & IEEE Proceedings [C1]:**
  - Official IEEE proceedings link and DOI to be added once published.
- [x] **Deep Learning Indaba 2026 Poster [P2]:**
  - *Title:* "Adaptive Low-Light Enhancement for Road Anomaly Detection: A Multi-Architecture Benchmark and Edge Deployment Study"
  - *Poster ID:* GP-17
  - *Status:* Co-authored poster; presented by Obed Honour Eje.
  - *Authors:* Obed Honour Eje, Glory Kuzayet Bagai, Oluwatosin Kolade, **Samuel Ayomide Abolarinwa**, and Jibril Abdullahi Bala.
  - *Venue:* Pan-Atlantic University, Lagos, Nigeria (2–7 August 2026).
  - *Verified Links:* [[Poster PDF]](https://drive.google.com/file/d/1VcqZy3lxdh1MiQDyTwlb_WfunWTI5R4z/view?usp=drive_link) &middot; [[Official Programme]](https://deeplearningindaba.com/2026/posters-2026/) &middot; [[Event]](https://deeplearningindaba.com/2026/)
- [x] **IndabaX Nigeria 2026 Poster [P1]:**
  - *Heading:* Rendered as a truthful descriptive heading: `Road anomaly detection research`.
  - *Status:* Co-authored poster; presented at IndabaX Nigeria 2026.
  - *Venue:* University of Ibadan, Ibadan, Nigeria (11–14 May 2026).
  - *Verified Link:* [[Event Details]](https://deeplearningindaba.com/2026/indabax-nigeria/)
- [ ] **Unresolved P1 Formal Title and Author Order:**
  - Tracking pending soft copy or official confirmation of the exact title and full author list from Samuel.
- [x] **Conference Visuals Gallery Removed:**
  - Removed conference gallery component and stock fallback entirely from Publications/Presentations. Folder preserved intact in Git.

---

## 3. Research, Experience & Projects

- [x] **Education Entry:**
  - Federal University of Technology, Minna (FUT Minna)
  - B.Eng. in Mechatronics Engineering &middot; Minna, Nigeria
  - 2023–2028 (expected) &middot; CGPA: 4.63 / 5.00
- [x] **AEIRG Supervision:**
  - Supervisors confirmed and updated: Dr Taliha Abiodun Folorunso and Dr Jibril Abdullahi Bala.
- [x] **GWIN Supervision:**
  - Prof. Elizabeth N. Onwuka and Dr Michael David.
- [x] **Understated Repository Links:**
  - Replaced generic boxed Code buttons with underlined text links and GitHub icons:
    - OpenVLA: `GitHub` (`https://github.com/SamuelAbolarinwa/layer-selective-peft-vla`)
    - Nav2: `GitHub` (`https://github.com/SamuelAbolarinwa/ros2-nav2-comparative-evaluation-of-path-planners`)
    - Road Anomaly: `GitHub` (`https://github.com/SamuelAbolarinwa/yolov10-road-anomaly-detection`)
    - UR3e: `GitHub: ROS 2 Workspace` (`https://github.com/HonourObed/edgemind_ws`)
    - F1TENTH: `GitHub` (`https://github.com/SamuelAbolarinwa/F1Tenth-AuR-Nav`)
    - MaternaAI: `GitHub: Frontend` (`https://github.com/SamuelAbolarinwa/MaternaAi-UI`) and `GitHub: API` (`https://github.com/SamuelAbolarinwa/MaternaAI`)
- [ ] **ESP32 Robotic Arm Repository:**
  - Firmware not yet pushed to a public repository; clean description maintained without fake links.

---

## 4. Community & Teaching

- [x] **Replaced Leadership & Teaching with Community & Teaching:**
  - Technical Lead, IEEE Robotics and Automation Society Student Body, FUT Minna (`galleryId: "ras-ros2"`)
  - Robotics Focus Group Leader, ML Collective Africa (no gallery attached)
  - Software and AI Track Lead, Summer with DOME (`galleryId: "summer-with-dome"`)
  - Assistant Technical Lead, MATLAB Student Community, FUT Minna
  - Hands-On Practical Outreach Coordinator, WAAW Foundation, FUTMinna Chapter (`galleryId: "stem-outreach"`)
  - Founding Member, NIEEE Student Chapter, FUT Minna
  - Co-Founder and CTO, Edukrest Limited (secondary industry role)

---

## 5. Media & Slideshow System

- [x] **Automatic Cycling (~5s):** Implemented on all galleries with >= 2 images.
- [x] **Accessible Pause/Play Controls:** Added to all multi-image galleries.
- [x] **Smart Pause Listeners:** Pauses cycling on pointer hover, keyboard focus within the gallery, document hidden (`visibilitychange`), and offscreen viewport position (`IntersectionObserver`).
- [x] **Reduced Motion Overrides:** Default to paused on initial render when `prefers-reduced-motion: reduce` is active.
- [x] **Incongruous Preview Replacements:** OpenVLA preview replaced with neutral robotic manipulation; F1TENTH preview replaced with miniature technical vehicle.
- [x] **Production Isolation:** Standard production build renders zero preview media or preview badges.

---

## 6. Internal Verification Log

- [x] **TypeScript Lint:** `tsc --noEmit` passed with 0 errors.
- [x] **Production Build:** `vite build` completed cleanly in 7.13s.
- [x] **Preview Build:** `VITE_GALLERY_PREVIEW=true vite build` completed cleanly.
- [x] **Em Dash Check:** 0 em dashes in `src/`.
- [ ] **Production Hosting Availability:** `samuelabolarinwa.web.app` and `samuelabolarinwa.github.io` return HTTP 404 pending deployment.
