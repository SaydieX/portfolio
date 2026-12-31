// Central portfolio data — populated directly from Paras Kumar's resume.
export const PORTFOLIO = {
  name: 'Paras Kumar',
  domain: 'paras.saydie.in',
  role: 'Creative Director, Video Editor & Motion Graphics Designer',
  experienceYears: '6+ Years',
  resumeUrl:
    'https://docs.google.com/document/d/1qiaQlmk-FHhbZy-x0ahlLMg1ah5SpeB5M2DKmRPu2tc/edit?usp=drive_link',
  portfolioDriveUrl:
    'https://drive.google.com/drive/folders/109L5U1zqAz8v7q-miI5arQpQeZvnNM4W?usp=drive_link',
  email: 'paras11210@gmail.com',
  phone: '+91 8219013334',
  socials: [
    {
      label: 'LinkedIn',
      handle: 'paras-kumar',
      url: 'https://www.linkedin.com/in/paras-kumar-5611021a0/',
    },
    {
      label: 'Instagram',
      handle: '@saydie_x',
      url: 'https://www.instagram.com/saydie_x/',
    },
    {
      label: 'Behance',
      handle: 'paras_kumar',
      url: 'https://www.behance.net/paras_kumar',
    },
    {
      label: 'Portfolio Drive',
      handle: 'Video Archive',
      url: 'https://drive.google.com/drive/folders/109L5U1zqAz8v7q-miI5arQpQeZvnNM4W?usp=drive_link',
    },
  ],
  tools: [
    'After Effects',
    'Premiere Pro',
    'Photoshop',
    'Illustrator',
    'Audition',
    'DaVinci Resolve',
    'Blender 3D',
    'Unreal Engine',
    'FL Studio',
  ],
  skills: [
    {
      num: '01',
      tag: 'Post-Production',
      title: 'Video Editing & Pacing',
      description:
        '6+ years editing short videos, long-form YouTube documentaries, case studies, and podcasts for social media, startups, and ads.',
      items: ['Premiere Pro', 'DaVinci Resolve', 'Retention Pacing', 'Color Grading'],
    },
    {
      num: '02',
      tag: 'Visual Craft',
      title: 'Motion Graphics & 3D',
      description:
        'Vector animations, infographics, Blender 3D visual recreations with AI workflows, and Unreal Engine 3D environments.',
      items: ['After Effects', 'Blender 3D', 'Unreal Engine', 'Illustrator'],
    },
    {
      num: '03',
      tag: 'Narrative & Audio',
      title: 'Direction, Scripting & Sound',
      description:
        'Leading visual storytelling, viral short-form patterns, scriptwriting, and layered sound design using FL Studio & Audition.',
      items: ['Storytelling', 'Scriptwriting', 'FL Studio', 'Adobe Audition'],
    },
    {
      num: '04',
      tag: 'Leadership',
      title: 'Creative Management & Strategy',
      description:
        'Directing multiple teams of editors, motion designers, and scriptwriters while scaling multi-channel YouTube & Instagram growth.',
      items: ['Team Direction', 'Content Strategy', 'YouTube SEO', 'Workflows'],
    },
  ],
  // Add a YouTube embed URL (e.g. "https://www.youtube.com/embed/VIDEO_ID") or MP4 path in videoUrl to play inline.
  projects: [
    {
      id: 'artemis-mission',
      title: 'Artemis Mission Explainer',
      category: 'Motion Graphics',
      aspect: '16:9',
      year: '2026',
      role: 'Creative Direction • Motion Design • Script',
      tools: 'After Effects • Blender 3D • Premiere Pro',
      thumbnail: 'assets/artemis-motion.jpg',
      videoUrl: '',
      summary:
        'Telemetry-driven documentary breakdown visualizing the Lunar Gateway orbit with crisp kinetic graphics and pacing cues.',
      note: 'Built the 3-second lunar zoom hook first, then locked every HUD callout to the voiceover cadence.',
    },
    {
      id: 'reel-cinema',
      title: 'Viral Short-Form Series',
      category: 'Video Editing',
      aspect: '9:16',
      year: '2026',
      role: 'Lead Editor • Content Strategist',
      tools: 'Premiere Pro • DaVinci Resolve • FL Studio',
      thumbnail: 'assets/reel-cinema.jpg',
      videoUrl: '',
      summary:
        'Multi-million-view short-form storytelling cuts engineered for hook clarity, warm tungsten film emulation, and tight sound design.',
      note: 'Stripped every dead breath and cut on movement so viewers stay through the payoff.',
    },
    {
      id: 'nisar-3d',
      title: 'NISAR Satellite Visualization',
      category: '3D & VFX',
      aspect: '16:9',
      year: '2025',
      role: '3D Artist • VFX Recreations',
      tools: 'Blender 3D • Unreal Engine • After Effects',
      thumbnail: 'assets/nisar-3d.jpg',
      videoUrl: '',
      summary:
        '3D orbital radar sweep and earth-observation visualization balancing technical accuracy with cinematic lighting.',
      note: 'Keyframed the sun glint along the solar array to sell real scale above the horizon.',
    },
    {
      id: 'kinetic-type',
      title: 'Editorial Motion Package',
      category: 'Motion Graphics',
      aspect: '9:16',
      year: '2025',
      role: 'Motion Designer • Art Direction',
      tools: 'After Effects • Illustrator • Photoshop',
      thumbnail: 'assets/kinetic-reel.jpg',
      videoUrl: '',
      summary:
        'Tactile paper-cut typography system, vector infographics, and reel opener pack built for creators and US/UK startups.',
      note: 'Zero robotic easing — slight overshoot and paper texture give the motion a hand-cut feel.',
    },
    {
      id: 'director-suite',
      title: 'Documentary Cut & Grade',
      category: 'Video Editing',
      aspect: '16:9',
      year: '2025',
      role: 'Director • Editor • Colorist',
      tools: 'DaVinci Resolve • Premiere Pro • Audition',
      thumbnail: 'assets/director-grade.jpg',
      videoUrl: '',
      summary:
        'Faceless documentary and case-study post-production pipeline from storyboard assembly and RAW grading to final master.',
      note: 'Consistent folder structure and marker workflows keep multi-editor teams calm and fast.',
    },
  ],
  scripts: [
    {
      title: 'Project: Artemis Mission Outline',
      badge: 'DOCU / 0:45',
      beats: [
        {
          label: '[HOOK: 0:00 – 0:03]',
          visual: 'Rapid zoom into lunar surface with wireframe orbital ring.',
          audio: '"We aren\'t just going back. We are staying."',
        },
        {
          label: '[BODY: 0:03 – 0:45]',
          visual: '3D cutaway breakdown of the Gateway station and NRHO path.',
          audio: 'Fast cuts synced tightly to a low-frequency pulse.',
        },
      ],
      note: '↑ Keep the silence right before the word "staying" for punch.',
    },
    {
      title: 'Project: NISAR Satellite Breakdown',
      badge: '3D EXPLAINER / 0:50',
      beats: [
        {
          label: '[HOOK: 0:00 – 0:05]',
          visual: 'Earth mapping grid overlay sweeping across the terminator.',
          audio: '"This is how we see the invisible."',
        },
        {
          label: '[BODY: 0:05 – 0:50]',
          visual: '3D render of dual-frequency radar wavelengths hitting terrain.',
          audio: 'Methodical pacing emphasizing orbital scale and precision.',
        },
      ],
      note: '↑ Match cyan radar sweep with rising synth swell.',
    },
  ],
  timeline: [
    {
      meta: 'Nov 2026 – Present · NB Media',
      title: 'Creative Director',
      bullets: [
        'Leading overall creative direction, visual storytelling, and brand identity across multiple YouTube and Instagram channels.',
        'Directing video editors, motion designers, and content workflows to scale high-retention short-form and documentary production.',
        'Overseeing multi-channel content strategy, creative standards, 3D/AI visual innovation, and guiding scriptwriters and editors across teams.',
      ],
    },
    {
      meta: 'Jan 2026 – Oct 2026 · NB Media',
      title: 'Video Editor & Content Strategist',
      bullets: [
        'Produced viral short-form content reaching multi-million views and researched repeatable viral Shorts patterns.',
        'Combined Blender 3D with AI tools for visual storytelling, edited YouTube documentaries, and repurposed long-form into Shorts.',
        'Handled scripting, YouTube/Instagram uploads, and channel SEO.',
      ],
    },
    {
      meta: 'Sep 2024 – Dec 2025 · Independent',
      title: 'Freelance Video Editor',
      bullets: [
        'Edited long- and short-form content and 2D motion graphic Shorts for social media creators.',
        'Partnered directly with US and UK startups, applying retention-first storytelling.',
      ],
    },
    {
      meta: 'Apr 2024 – Sep 2024 · Pinnakle Media',
      title: 'Video Editor',
      bullets: [
        'Boosted client follower growth, watch time, and retention using motion graphics, clean SFX, music, and creative storytelling.',
      ],
    },
    {
      meta: 'Apr 2022 – Nov 2023 · GIGL Summaries',
      title: 'Video Editor',
      bullets: [
        'Edited faceless documentaries and case-study videos for YouTube with After Effects animations, seamless transitions, and RAW/stock grading.',
      ],
    },
    {
      meta: 'Jan 2020 – Mar 2022 · Knowtion',
      title: 'Video Editor & After Effects Animator',
      bullets: [
        'Grew a brand-new YouTube channel to 82k+ views through vector animations (Illustrator), infographics, storytelling, and sound design.',
      ],
    },
  ],
  education: [
    {
      degree: 'Masters in Computer Application (MCA)',
      school: 'Himachal Pradesh University',
      period: 'Aug 2024 – Jun 2026',
    },
    {
      degree: 'Bachelors in Computer Application (BCA)',
      school: 'Degree College Solan',
      period: 'Aug 2021 – Jul 2024',
    },
  ],
};
