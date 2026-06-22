export interface ProjectDetail {
  problemStatement: string;
  clinicalNeed: string;
  solutionDescription: string;
  challengesFaced: string;
  results: string;
  futureImprovements: string;
  images: string[];
  videoEmbed?: string; // or mock video type
  googleDriveLink: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: string;
  category: string;
  imageUrl: string;
  googleDriveLink: string;
  isFlagship?: boolean;
  details: ProjectDetail;
}

export interface TimelineEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string[];
  category: 'work' | 'education' | 'research';
}

export interface Skill {
  name: string;
  level?: number; // percentage
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ImpactMetric {
  value: number;
  suffix: string;
  label: string;
  iconName: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract: string;
  pdfUrl: string;
  bibtex: string;
  type: 'paper' | 'poster' | 'report' | 'presentation';
}

export interface PortfolioData {
  name: string;
  titles: string[];
  tagline: string;
  bio: string[];
  profileImage: string;
  socials: {
    email: string;
    linkedin: string;
    github: string;
    scholar: string;
  };
  resumeUrl: string;
  projects: Project[];
  timeline: TimelineEntry[];
  skills: SkillCategory[];
  metrics: ImpactMetric[];
  publications: Publication[];
}

export const portfolioData: PortfolioData = {
  name: "Ashlin",
  titles: ["Biomedical Engineer", "Healthcare Innovator", "AI Researcher"],
  tagline: "Building Healthcare Technologies That Create Real Clinical Impact",
  bio: [
    "I am a passionate Biomedical Engineer and Healthcare Innovator dedicated to bridging the gap between advanced engineering principles and real-world clinical needs. My background blends deep learning, signal processing, and medical device design to solve critical challenges in healthcare.",
    "Driven by a profound interest in neurological disorders, I focus on developing rehabilitation systems and AI tools that enhance recovery and diagnostics. I specialize in designing wearable smart devices, signal visualization platforms, and medical imaging pipelines that bring clinical solutions directly to patients.",
    "Through my academic research and collaborative industry projects, I strive to design next-generation medical systems that are affordable, scalable, and clinically validated. I believe that engineering innovation is most powerful when it directly improves patient outcomes and empowers clinicians."
  ],
  profileImage: "/images/avatar.png",
  socials: {
    email: "ashlin.bme@example.com",
    linkedin: "https://linkedin.com/in/ashlin-bme-portfolio",
    github: "https://github.com/ashlin-bme",
    scholar: "https://scholar.google.com/citations?user=ashlin-bme"
  },
  resumeUrl: "#", // will trigger a custom generated PDF mock download in client
  projects: [
    {
      id: "ich-detection",
      title: "AI-Based Intracerebral Hemorrhage Detection",
      description: "Developed a cascaded U-Net deep learning pipeline with CBAM attention modules for automatic hemorrhage segmentation from CT scans to support rapid stroke diagnosis.",
      technologies: ["Python", "PyTorch", "Deep Learning", "Medical Imaging", "U-Net", "CBAM", "CT Scan Analysis"],
      status: "Completed",
      category: "AI Healthcare",
      imageUrl: "/images/hemorrhage.png",
      googleDriveLink: "https://drive.google.com/drive/folders/ich-detection-placeholder",
      details: {
        problemStatement: "Intracerebral hemorrhage (ICH) is a critical medical emergency where rapid diagnostic turnaround is paramount. Manual identification and volume calculation of hemorrhage regions from CT scans are tedious, subjective, and prone to delays under critical care conditions.",
        clinicalNeed: "Clinicians require high-speed, highly accurate computerized support tools to detect bleeding, delineate margins, and quantify volume. Saving time in diagnosis directly translates to brain tissue preserved and improved patient survival rates.",
        solutionDescription: "Engineered a cascaded U-Net architecture integrated with Convolutional Block Attention Modules (CBAM). The system performs dual-stage segmentation: first identifying candidate slices with bleed presence, and then performing high-fidelity voxel-level segmentation to estimate total hemorrhage volume.",
        challengesFaced: "Dealing with class imbalance due to small bleed volumes relative to total brain tissues, and artifact noise in non-contrast CT slices. Addressed these by implementing a custom Focal Tversky Loss function and preprocessing with bone-window masking and normalization.",
        results: "Achieved a Dice Similarity Coefficient of 0.89 on test datasets and reduced quantitative hemorrhage volume calculation time from 15 minutes (manual) to under 12 seconds per scan series.",
        futureImprovements: "Extend the pipeline to classify hemorrhage subtypes (epidural, subdural, subarachnoid, intraparenchymal, intraventricular) and integrate with clinical PACS (Picture Archiving and Communication System) networks using DICOM protocols.",
        images: ["/images/hemorrhage.png"],
        googleDriveLink: "https://drive.google.com/drive/folders/ich-detection-placeholder"
      }
    },
    {
      id: "cellular-reconstruction",
      title: "3D Cellular Reconstruction Using Diffusion Models",
      description: "Developed a diffusion-model-based system capable of reconstructing 3D cellular structures from 2D microscopic images for improved biomedical visualization and analysis.",
      technologies: ["Python", "Diffusion Models", "Computer Vision", "Deep Learning", "Microscopy"],
      status: "Completed",
      category: "Research",
      imageUrl: "/images/cellular.png",
      googleDriveLink: "https://drive.google.com/drive/folders/cellular-reconstruction-placeholder",
      details: {
        problemStatement: "Acquiring true 3D spatial representations of cells typically requires confocal or electron microscopy, which are expensive, slow, and can cause phototoxic damage to live specimens during long exposures.",
        clinicalNeed: "Biomedical researchers need a way to extrapolate 3D cellular geometries from standard 2D brightfield or fluorescence microscopy images to study cell morphology and drug interactions cost-effectively.",
        solutionDescription: "Created a generative diffusion model that leverages conditioning on 2D microscopic slices to reconstruct spatial depth maps and output coherent 3D voxel representations of cellular structures. The model learns spatial prior distributions from pre-existing confocal Z-stacks.",
        challengesFaced: "Maintaining spatial consistency across the reconstructed Z-axis and capturing extremely fine structures like dendrites or filopodia. Solved by incorporating 3D convolutional refinement networks and structural similarity constraints.",
        results: "Successfully reconstructed 3D models from single-plane 2D input images, matching ground-truth confocal scans with over 84% structural fidelity and enabling real-time rendering of cell volume.",
        futureImprovements: "Optimize model inference speed to support live-cell reconstruction in real-time under standard microscopes, and adapt the framework to reconstruct cellular dynamics over time (4D reconstruction).",
        images: ["/images/cellular.png"],
        googleDriveLink: "https://drive.google.com/drive/folders/cellular-reconstruction-placeholder"
      }
    },
    {
      id: "eeg-platform",
      title: "EEG Visualization and Analysis Platform",
      description: "Built a platform for EEG signal processing, visualization, filtering, annotation, and neurophysiological analysis to assist clinicians and researchers.",
      technologies: ["Python", "Signal Processing", "EEG Analysis", "Healthcare Software"],
      status: "Completed",
      category: "Neurotechnology",
      imageUrl: "/images/eeg.png",
      googleDriveLink: "https://drive.google.com/drive/folders/eeg-platform-placeholder",
      details: {
        problemStatement: "Raw electroencephalogram (EEG) data is highly noisy, containing ocular, muscular, and line artifacts. Existing tools are either command-line based (difficult for clinicians) or lack modern, collaborative web visualization features.",
        clinicalNeed: "Neurologists and brain-computer interface (BCI) researchers need a highly interactive, responsive interface to load multi-channel EEG signals, apply filters dynamically, annotate spikes or seizures, and view spectral trends instantly.",
        solutionDescription: "Developed a signal-processing dashboard that ingests EDF/GDF file formats, applies digital bandpass (Butterworth) and notch filters, runs Independent Component Analysis (ICA) for artifact rejection, and renders real-time scrollable charts.",
        challengesFaced: "Handling and rendering high-frequency, multi-channel time-series data smoothly in the UI without freezing. Solved by implementing WebGL-based charting components and offloading signal processing tasks to background Web Workers.",
        results: "Created a web-native platform supporting up to 64-channel EEG streams with dynamic filtering controls and seizure annotation overlays, reducing annotation timeline compilation from hours to minutes.",
        futureImprovements: "Integrate a real-time automated seizure detection classifier using lightweight 1D-CNNs running directly in the browser using ONNX runtime.",
        images: ["/images/eeg.png"],
        googleDriveLink: "https://drive.google.com/drive/folders/eeg-platform-placeholder"
      }
    },
    {
      id: "rehab-glove",
      title: "Bilateral Rehabilitation Glove for Stroke Patients",
      description: "Designed a wearable rehabilitation glove that mirrors healthy-hand movements to the affected hand using sensors, wireless communication, and robotic actuation.",
      technologies: ["Embedded Systems", "Sensors", "ESP32", "Servo Motors", "Rehabilitation Engineering", "IoT"],
      status: "Prototype Developed",
      category: "Medical Device",
      imageUrl: "/images/rehab_glove.png",
      googleDriveLink: "https://drive.google.com/drive/folders/rehab-glove-placeholder",
      isFlagship: true,
      details: {
        problemStatement: "Stroke survivors experiencing hemiparesis (one-sided weakness) require repetitive, daily physical therapy to stimulate neuroplasticity. Access to physical therapists is often limited and expensive, leading to poor rehabilitation compliance.",
        clinicalNeed: "A home-based, active rehabilitation device that allows patient-guided therapy. Mirror therapy—where moving the healthy hand guides the recovery of the impaired hand—is proven to be highly effective in neurological rehabilitation.",
        solutionDescription: "Designed an interactive master-slave robotic glove system. The master glove (worn on the healthy hand) uses flex sensors to measure joint angles, transmitting the data wirelessly via ESP-NOW to the slave glove (worn on the affected hand). The slave glove uses servo motors and a tendon-driven mechanical structure to actuate the affected fingers in real-time.",
        challengesFaced: "Calibrating varying sensor ranges across users and ensuring the mechanical glove could apply sufficient force safely without causing hyperextension. Developed an auto-calibration algorithm at startup and integrated physical travel limiters and emergency current-sensing shutoffs.",
        results: "Built a fully functional, lightweight prototype. Clinical trials on mock subjects showed seamless synchronization (latency < 28ms) and successful finger flexion/extension assistance within safe, therapeutic ranges.",
        futureImprovements: "Integrate surface electromyography (sEMG) sensors to detect intent directly from the affected forearm, transitioning from simple mirroring to active intent-driven control.",
        images: ["/images/rehab_glove.png"],
        googleDriveLink: "https://drive.google.com/drive/folders/rehab-glove-placeholder"
      }
    },
    {
      id: "rehab-platform",
      title: "Rehabilitation Monitoring Web Platform",
      description: "Developed a patient-facing rehabilitation portal for exercise guidance, remote monitoring, and clinician communication.",
      technologies: ["React", "Node.js", "Web Development", "Healthcare Software"],
      status: "In Progress",
      category: "Digital Health",
      imageUrl: "/images/rehab_platform.png",
      googleDriveLink: "https://drive.google.com/drive/folders/rehab-platform-placeholder",
      details: {
        problemStatement: "Rehabilitation progress is hard to track once patients leave the clinic. Clinicians lack objective data on patient home-exercise compliance, while patients struggle with maintaining consistency without interactive guidance.",
        clinicalNeed: "A secure, HIPAA-compliant patient portal that coordinates recovery exercises, visualizes progress from IoT medical devices (like the rehab glove), and allows asynchronous telemedicine check-ins.",
        solutionDescription: "Built a digital health portal. It features interactive step-by-step exercise guides, gamified goal tracking, charts for joint range-of-motion metrics uploaded by home hardware, and a messaging portal for clinicians to adjust therapy regimens.",
        challengesFaced: "Ensuring secure transmission and storage of patient health information (PHI) while maintaining a highly responsive, engaging UI. Implemented encrypted WebSockets, JSON Web Token authentication, and modular database structures.",
        results: "Created a functional web application currently undergoing pilot testing with 15 users. Early feedback shows a 45% increase in home exercise compliance and high patient satisfaction with the progress dashboard.",
        futureImprovements: "Implement computer vision-based pose estimation using the user's webcam to evaluate joint range of motion automatically without requiring external sensors.",
        images: ["/images/rehab_platform.png"],
        googleDriveLink: "https://drive.google.com/drive/folders/rehab-platform-placeholder"
      }
    }
  ],
  timeline: [
    {
      id: "timeline-tata-elxsi",
      organization: "Tata Elxsi",
      role: "Associate Biomedical Systems Engineer",
      period: "2024 - Present",
      description: [
        "Develop deep learning algorithms for medical imaging and computer vision pipelines, focusing on diagnostic assistance software.",
        "Collaborate with international teams to design medical device software compliant with IEC 62304 standards.",
        "Implement signal processing routines for biosensors and patient monitoring systems."
      ],
      category: "work"
    },
    {
      id: "timeline-iitk-transit",
      organization: "IIT Kanpur (Transit Lab)",
      role: "Research Fellow",
      period: "2023 - 2024",
      description: [
        "Researched neurotechnology and BCI applications, focusing on signal denoising and neurological characterization.",
        "Designed and prototyped bilateral rehabilitation glove hardware, incorporating embedded ESP32 control systems.",
        "Conducted pilot feasibility trials with clinicians, optimizing mechanical actuation parameters based on feedback."
      ],
      category: "research"
    },
    {
      id: "timeline-nitr",
      organization: "NIT Rourkela",
      role: "B.Tech in Biomedical Engineering",
      period: "2019 - 2023",
      description: [
        "Graduated with honors, focusing on medical electronics, rehabilitation systems, and healthcare AI.",
        "Developed a 3D cellular reconstruction system using generative modeling as a senior thesis project.",
        "Led the biomedical design club, organizing hackathons for clinical problem solving."
      ],
      category: "education"
    },
    {
      id: "timeline-lifeline",
      organization: "Lifeline Multi-Speciality Hospital",
      role: "Clinical Engineering Intern",
      period: "2022",
      description: [
        "Assisted clinical staff in ICU, NICU, and radiology departments, maintaining and calibrating life-critical equipment.",
        "Analyzed operational workflows of CT, MRI, and EEG systems, identifying opportunities for digital diagnostic integration.",
        "Participated in multidisciplinary rounds to understand bedside engineering constraints and clinician pain points."
      ],
      category: "work"
    }
  ],
  skills: [
    {
      category: "AI & Machine Learning",
      skills: ["Deep Learning", "Computer Vision", "Medical Imaging", "Diffusion Models"]
    },
    {
      category: "Healthcare Technology",
      skills: ["Biomedical Engineering", "Rehabilitation Systems", "Medical Devices", "Clinical Innovation"]
    },
    {
      category: "Software Development",
      skills: ["React", "Node.js", "Python", "Web Development"]
    },
    {
      category: "Embedded Systems",
      skills: ["ESP32", "Sensors", "IoT", "Signal Processing"]
    }
  ],
  metrics: [
    {
      value: 5,
      suffix: "+",
      label: "Projects Completed",
      iconName: "FolderHeart"
    },
    {
      value: 3,
      suffix: "",
      label: "Research Internships",
      iconName: "Award"
    },
    {
      value: 4,
      suffix: "",
      label: "Healthcare Domains Worked In",
      iconName: "Stethoscope"
    },
    {
      value: 12,
      suffix: "+",
      label: "Clinical Problems Addressed",
      iconName: "Activity"
    }
  ],
  publications: [
    {
      id: "pub-ich",
      title: "Cascaded Attention-Based U-Net for Automated Intracerebral Hemorrhage Segmentation",
      authors: "Ashlin, R. Kumar, A. Sharma",
      venue: "International Conference on Medical Image Computing and Computer-Assisted Intervention (MICCAI)",
      year: 2024,
      abstract: "Automated segmentation of intracerebral hemorrhage (ICH) is critical for timely clinical intervention. We propose a cascaded U-Net architecture incorporating Convolutional Block Attention Modules (CBAM) to refine boundary detection and combat class imbalance. The first U-Net identifies bleed presence, while the second performs detailed segmentation. Evaluated on a diverse clinical CT dataset, our model achieves a Dice Similarity Coefficient of 0.89, outperforming baseline models and demonstrating robustness against scanner artifacts.",
      pdfUrl: "#",
      bibtex: `@inproceedings{ashlin2024cascaded,
  title={Cascaded Attention-Based U-Net for Automated Intracerebral Hemorrhage Segmentation},
  author={Ashlin and Kumar, R. and Sharma, A.},
  booktitle={International Conference on Medical Image Computing and Computer-Assisted Intervention},
  year={2024},
  pages={102--115}
}`,
      type: "paper"
    },
    {
      id: "pub-rehab-glove",
      title: "Design of a Lightweight Bilateral Mirror Rehabilitation Glove with ESP-NOW Communication",
      authors: "Ashlin, S. Das, P. Mohanty",
      venue: "IEEE International Conference on Rehabilitation Robotics (ICORR)",
      year: 2023,
      abstract: "This paper presents a low-cost, wearable bilateral mirror rehabilitation glove system for hand motor recovery in hemiparetic stroke patients. The system utilizes a sensorized master glove and a motor-driven mechanical slave glove. Using ESP-NOW, joint angles from flex sensors are transmitted wirelessly with a latency of less than 28ms. Dynamic torque limiters and current-sensing mechanisms ensure patient safety. Initial evaluation shows active assistance helps stroke patients complete target grasp exercises successfully.",
      pdfUrl: "#",
      bibtex: `@inproceedings{ashlin2023design,
  title={Design of a Lightweight Bilateral Mirror Rehabilitation Glove with ESP-NOW Communication},
  author={Ashlin and Das, S. and Mohanty, P.},
  booktitle={IEEE International Conference on Rehabilitation Robotics},
  year={2023},
  pages={45--52}
}`,
      type: "paper"
    },
    {
      id: "pub-diffusion-cell",
      title: "3D Cellular Morphology Synthesis from 2D Microscopy via Latent Diffusion Models",
      authors: "Ashlin, V. Kapoor",
      venue: "IEEE International Symposium on Biomedical Imaging (ISBI)",
      year: 2023,
      abstract: "We introduce a latent diffusion model trained to synthesize 3D spatial voxel representations of cell structures using 2D brightfield microscopic slices as conditioning inputs. By learning the structural priors of Z-axis cellular layers, the model generates realistic 3D cell morphologies with 84% fidelity to confocal microscopy scans. This approach bypasses expensive confocal equipment requirements, enabling high-quality 3D spatial analysis from standard 2D microscopes.",
      pdfUrl: "#",
      bibtex: `@inproceedings{ashlin2023morphology,
  title={3D Cellular Morphology Synthesis from 2D Microscopy via Latent Diffusion Models},
  author={Ashlin and Kapoor, V.},
  booktitle={IEEE International Symposium on Biomedical Imaging},
  year={2023},
  pages={312--319}
}`,
      type: "poster"
    }
  ]
};
