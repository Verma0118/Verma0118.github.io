// ─── EDIT THIS FILE to update your portfolio content ───────────────────────

export const personalInfo = {
  name: "Aarav Verma",
  title: "Aerospace Engineering Student",
  school: "University of Illinois Urbana-Champaign",
  major: "Aerospace Engineering, CS Minor",
  bio: "Aerospace Engineering student at UIUC. I build hardware that flies and moves. Project Manager at NOBE leading interceptor technology development, and Build Team Engineer at UAV@Illinois building race-ready FPV drones.",
  skills: {
    cadSimulation: ["NX Siemens", "SolidWorks", "Fusion", "CATIA V5", "KiCad", "ANSYS", "MATLAB", "Simulink"],
    software: ["Python", "TypeScript", "React", "C++", "Git", "ROS"],
    manufacturing: ["FDM 3D Printing", "CNC Machining", "Laser Cutting", "Sheet Metal Fabrication"],
  },
  education: "B.S. Aerospace Engineering, University of Illinois Urbana-Champaign, 2025 to 2029",
  currentFocus: "Compliance software for drone operators, and autonomous UAV systems",
  organizations: [
    "NOBE, Project Manager",
    "UAV@Illinois, Build Team Engineer",
  ],
  previousWork: [
    "Ghost Electric Motorcycles, Drivetrain Engineer",
    "Illinois Space Society, Space Shot Structural Engineer",
    "Tarform, Mechanical Design Engineer Intern (Part-Time)",
  ],
  resumeUrl: "/resume.pdf",
  portfolioPdfUrl: "/Aarav_Verma_Portfolio.pdf",
  email: "aarav.verma.eng0118@gmail.com",
  githubUrl: "https://github.com/Verma0118",
  linkedinUrl: "https://www.linkedin.com/in/aaravverma0118",
};

// Featured on homepage, add title, org, role, date, description, tags, and GLB path
export const cadProjects = [
  {
    id: 1,
    title: "Full Drone + Computer System",
    organization: "NOBE, Canary Drone Project",
    role: "Engineering Lead",
    dateRange: "Feb 2026 to May 2026",
    location: "UIUC",
    description: "Designed a modular drone airframe in Fusion with a Jetson housing and foldable leg motors on 4 snap-lock hinges, with no tools needed to swap configs in the field. FEA under 12N thrust load confirmed FOS above 2.0. BOM covers 50+ components. Presented the design at the Cozad New Venture Challenge against 300+ teams for $500,000.",
    tags: ["UAV", "Avionics", "Autodesk Fusion", "FEA", "NOBE"],
    glbFileUrl: "/glb/full-drone-computer.glb",
  },
  {
    id: 2,
    title: "Toroidal Propeller Design",
    organization: "NOBE, Canary Drone Project",
    role: "Engineering Lead",
    dateRange: "Feb 2026 to May 2026",
    location: "UIUC",
    description: "Redesigned a 2-blade propeller to toroidal config in Fusion. Enclosing the blade-tip vortex path pushed thrust efficiency up ~11% at 4 to 6k RPM and dropped acoustic signature below 60 dB at 1m hover. FEA on the propeller and motor mount under 12N load confirmed FOS above 2.0.",
    tags: ["Propulsion", "Aerodynamics", "Autodesk Fusion", "FEA", "NOBE"],
    glbFileUrl: "/glb/toroidal-propeller.glb",
  },
  {
    id: 3,
    title: "Revolving Modular Hydroponic Tower",
    organization: "UIUC Residence Hall Idea Fair",
    role: "Designer & Builder",
    dateRange: "2024",
    location: "UIUC",
    description: "Revolving modular hydroponic tower designed in Fusion for the UIUC Residence Hall Idea Fair. Built the stacking system around FDM print constraints, with tolerances defined for every interlocking joint. Printed and assembled the full prototype in-house.",
    tags: ["Autodesk Fusion", "3D Printing", "DFM", "Modular Design"],
    glbFileUrl: "/glb/hydroponic-subscale.glb",
  },
  {
    id: 4,
    title: "Swingarm Assembly",
    organization: "Ghost Electric Motorcycles",
    role: "Drivetrain Engineer",
    dateRange: "Aug 2025 to Jan 2026",
    location: "UIUC",
    description: "Rear suspension swingarm in SolidWorks, reverse-engineered from the 2010 Kawasaki ZX-6R. Worked out anti-squat ratio and pivot geometry to match OEM kinematics, then validated stiffness under braking, acceleration, and cornering in ANSYS and MATLAB.",
    tags: ["Mechanical Design", "SolidWorks", "FEA", "Suspension", "ANSYS"],
    glbFileUrl: "/glb/swingarm.glb",
  },
  {
    id: 5,
    title: "GHOST Drivetrain Frame",
    organization: "Ghost Electric Motorcycles",
    role: "Drivetrain Engineer",
    dateRange: "Aug 2025 to Jan 2026",
    location: "UIUC",
    description: "Drivetrain frame in SolidWorks to mount and align motor, top rod, and swingarm to ±0.05 mm. Structural analysis in ANSYS and MATLAB confirmed stiffness under peak torque, chain tension, and rider weight across braking, cornering, and full acceleration.",
    tags: ["Structural Design", "SolidWorks", "FEA", "Drivetrain", "ANSYS"],
    glbFileUrl: "/glb/reduced-frame.glb",
  },
  {
    id: 6,
    title: "Haylon Technologies Interceptor Drone",
    organization: "NOBE, UIUC for Haylon Technologies",
    role: "Project Manager",
    dateRange: "June 2026 to Present",
    location: "UIUC",
    description: "Haylon builds hybrid battery systems for defense and electric aerospace, and partnered with NOBE on a small interceptor drone. As project manager of six developers, I set the 12-week roadmap, wrote every deliverable and rubric, and reviewed all CAD and code. The team presented its results to Haylon on December 13, and on December 21 the wired V2 airframe flew its first stable hover under pilot control.",
    tags: ["Autodesk Fusion", "3D Printing", "UAV", "Project Management", "NOBE"],
    glbFileUrl: "/glb/interceptor-final-mount.glb",
    link: { href: "/haylon-fea", label: "Build log, analysis and reviews" },
    slides: [
      {
        label: "Interceptor V2",
        title: "Haylon Technologies Interceptor Drone, V2",
        description: "Haylon builds hybrid battery systems for defense and electric aerospace, and partnered with NOBE on a small interceptor drone. As project manager of six developers, I set the 12-week roadmap, wrote every deliverable and rubric, and reviewed all CAD and code. The team presented its results to Haylon on December 13, and on December 21 the wired V2 airframe flew its first stable hover under pilot control.",
        tags: ["Autodesk Fusion", "MATLAB", "3D Printing", "UAV", "Project Management"],
        glbFileUrl: "/glb/interceptor-final-mount.glb",
      },
      {
        label: "Interceptor V1",
        title: "Haylon Technologies Interceptor Drone, V1",
        description: "The airframe that won the team design competition: a streamlined fuselage with four motor nacelles, screw-on winglets, and strap slots that lock the battery in place. V2 kept this layout and reworked the winglet adapter, winglet enclosure, and sharp corners.",
        tags: ["Autodesk Fusion", "3D Printing", "UAV", "Design Competition"],
        glbFileUrl: "/glb/interceptor-v2.glb",
      },
      {
        label: "Electronics",
        title: "Modular Electronics Mount",
        description: "The electronics stack rides on standoffs that hang from a screw-on nose cap, so the whole flight stack slides out in one piece for wiring and repairs. It carries the SpeedyBee F405 Mini flight controller and ESC stack plus the ESP32 companion board, and every joint threads into M3 heat-set inserts, so parts come apart and go back together cleanly, again and again.",
        tags: ["ESP32", "M3 Heat-Set Inserts", "Modular Design", "DFM"],
        glbFileUrl: "/glb/electronics-mount.glb",
      },
      {
        label: "Camera",
        title: "Forward Camera Mount",
        description: "A forward mount on the nose cap, first sized for the AKK BA3 FPV camera specified at kickoff. The team has since moved to an OV2640 module on the ESP32 companion board, meant to give the vision pipeline its onboard view. The ESP32 is programmed and running; image capture through it is still being validated.",
        tags: ["OV2640", "ESP32", "Computer Vision", "FEA"],
        glbFileUrl: "/glb/camera-mount.glb",
      },
    ],
  },
];

// Supporting models from the Haylon interceptor, shown as a sub-card under the
// main carousel. Source: NOBE-Haylon-FirstSem STL and GLB files, Dec 2026.
// The five concepts are the design-competition entries; they are numbered, not
// attributed, because the folder holds five styles and the paper names four.
export const haylonArchive = {
  organization: "Haylon Technologies Interceptor",
  dateRange: "Concepts, components and test hardware",
  slides: [
    {
      group: "Design competition",
      label: "Concept 1",
      title: "Design Competition, Concept 1",
      description: "One of the airframes from the team design competition. Every entry was a full Fusion assembly with real motors, ESC stack, battery, receiver and camera, scored on aerodynamics, modularity, printability and cable management.",
      tags: ["Autodesk Fusion", "Design Competition"],
      glbFileUrl: "/glb/haylon-concept-1.glb",
    },
    {
      group: "Design competition",
      label: "Concept 2",
      title: "Design Competition, Concept 2",
      description: "A second competition entry. Each design had to pass interference checks, balance its center of mass, and show serviceable cable routing before the team review.",
      tags: ["Autodesk Fusion", "Design Competition"],
      glbFileUrl: "/glb/haylon-concept-2.glb",
    },
    {
      group: "Design competition",
      label: "Concept 3",
      title: "Design Competition, Concept 3",
      description: "A third competition entry, built to the same rules: real sourced components, proper joints with only the frame grounded, and a scored review by the full team.",
      tags: ["Autodesk Fusion", "Design Competition"],
      glbFileUrl: "/glb/haylon-concept-3.glb",
    },
    {
      group: "Design competition",
      label: "Concept 4",
      title: "Design Competition, Concept 4",
      description: "A fourth competition entry. The final airframe took the winning fuselage and merged in the strongest features of the other designs, including the electronics standoff stack.",
      tags: ["Autodesk Fusion", "Design Competition"],
      glbFileUrl: "/glb/haylon-concept-4.glb",
    },
    {
      group: "Design competition",
      label: "Concept 5",
      title: "Design Competition, Concept 5",
      description: "A fifth competition entry, reviewed on the same shared rubric as the others before the team locked the final design.",
      tags: ["Autodesk Fusion", "Design Competition"],
      glbFileUrl: "/glb/haylon-concept-5.glb",
    },
    {
      group: "Components and test hardware",
      label: "Nose cap and mount",
      title: "Nose Cap and Electronics Mount",
      description: "The removable nose cap with the avionics frame attached. It mates to the fuselage through two M3 heat-set inserts, and the whole stack slides out as one unit for wiring and repairs.",
      tags: ["Autodesk Fusion", "M3 Heat-Set Inserts", "Modular Design"],
      glbFileUrl: "/glb/haylon-nosecone-mount.glb",
    },
    {
      group: "Components and test hardware",
      label: "ELRS enclosure",
      title: "ELRS Receiver Enclosure",
      description: "A low-profile case for the ExpressLRS radio receiver, with the antenna lead run out to its dipole so it clears the airframe.",
      tags: ["Autodesk Fusion", "ExpressLRS", "3D Printing"],
      glbFileUrl: "/glb/haylon-elrs-enclosure.glb",
    },
    {
      group: "Components and test hardware",
      label: "Motor test stand",
      title: "Motor Static Test Stand",
      description: "A 140 mm square base with two ring clamps that hold the final airframe still, so the motors can be run up on the bench before tethered and free-flight hover tests.",
      tags: ["Autodesk Fusion", "Test Fixture", "3D Printing"],
      glbFileUrl: "/glb/haylon-motor-test-stand.glb",
    },
  ],
};

// Circuit boards designed in KiCad, newest first. Files and numbers come from
// the board's export pack (KiCad-Learning/<project>/portfolio/manifest.json,
// made by KiCad-Learning/_tools/export_portfolio.py). Say plainly whether a
// board has been built.
export type BoardProject = {
  id: string;
  title: string;
  context: string;
  dateRange: string;
  description: string;
  status: string;
  tags: string[];
  glbFileUrl: string;
  /** Aim slightly below the board so it sits mid-frame while turning. */
  cameraTarget?: string;
  modelAlt: string;
  schematicPdfUrl: string;
  images: { src: string; alt: string; label: string }[];
};

export const boardProjects: BoardProject[] = [
  {
    id: "flight-computer",
    title: "Flight Computer for a Self-Landing Drone or Rocket",
    context: "Personal project",
    dateRange: "December 2026",
    description: "A four-layer board, 55 by 64 mm, designed to work in either vehicle. An STM32F405 reads a BMI088 motion sensor and a BMP280 barometer, logs to flash memory, and sends six signals to motor controllers or servos. It has ports for GPS, LIDAR and a radio, and runs from a battery of up to six cells or from USB-C. The schematic was drawn in KiCad, the parts placed with a script, and the traces routed with Freerouting.",
    status: "Design finished, and it passes KiCad's layout checks with no errors. Not yet built or tested.",
    tags: ["KiCad", "PCB Design", "STM32", "Avionics", "Freerouting"],
    glbFileUrl: "/glb/flight-computer-20261231.glb",
    cameraTarget: "auto -0.0024m auto",
    modelAlt: "3D model of the flight computer board: a green circuit board with a square processor in the middle, USB-C on the left edge, six rows of output pins on the right, and three white plugs along the bottom",
    schematicPdfUrl: "/projects/boards/flight-computer-20261231-schematic.pdf",
    images: [
      { label: "Top view", src: "/projects/boards/flight-computer-20261231-top.webp", alt: "Top view of the board. The processor sits in the middle, power parts at upper right, USB-C on the left edge, and GPS, LIDAR and radio plugs along the bottom." },
      { label: "Copper layout", src: "/projects/boards/flight-computer-20261231-layout.webp", alt: "Copper layout with front traces in red and back traces in blue. A wide strip on the right carries servo power past the six outputs." },
      { label: "Power", src: "/projects/boards/flight-computer-20261231-sch-power.webp", alt: "Power schematic: battery and USB-C each pass through a diode into a 5 volt converter, which feeds a 3.3 volt regulator." },
      { label: "Processor", src: "/projects/boards/flight-computer-20261231-sch-mcu.webp", alt: "Processor schematic: the STM32F405 with its crystal, boot and reset buttons, status light, radio plug and debug header." },
      { label: "Sensors", src: "/projects/boards/flight-computer-20261231-sch-sensors.webp", alt: "Sensor schematic: the BMI088 motion sensor, BMP280 barometer and W25Q128 flash memory." },
      { label: "Outputs", src: "/projects/boards/flight-computer-20261231-sch-outputs.webp", alt: "Output schematic: six three-pin outputs sharing one servo power input, plus the GPS and LIDAR plugs." },
    ],
  },
];

// Software projects. githubUrl null means no link is shown
export const softwareProjects = [
  {
    id: 1,
    title: "Haylon Intercept Sim",
    kind: "Simulation",
    description: "A browser simulation of the Haylon interceptor's control idea. Throw a target, pick straight, weaving, or erratic evasion, and watch the guidance law track and chase it in 3D. Built before any CAD or hardware existed, so the control logic was proven first.",
    githubUrl: "https://github.com/Verma0118/haylon-intercept-sim" as string | null,
    demoUrl: undefined as string | undefined,
    tags: ["JavaScript", "Three.js", "Vite", "Guidance", "State Machine"],
    steps: ["Detect", "Stabilize", "Track", "Guide"] as string[] | undefined,
    images: [
      { src: "/projects/sim-guidance.jpg", alt: "Haylon Intercept Sim during the guidance phase, with the interceptor tracking an inbound target along its trajectory", label: "Guidance" },
      { src: "/projects/sim-hit.jpg", alt: "Haylon Intercept Sim showing a completed intercept with the HIT result", label: "Intercept" },
    ] as { src: string; alt: string; label: string }[] | undefined,
  },
  {
    id: 2,
    title: "Volant Compliance Autopilot",
    kind: "Startup",
    description: "A drone operator films a walkaround, and Volant turns it into a Part 135-style compliance log. Computer-vision findings and flight telemetry combine into one verdict: compliant, conditional, or grounded.",
    githubUrl: null as string | null,
    demoUrl: "https://volant-compliance.vercel.app/" as string | undefined,
    tags: ["React", "TypeScript", "Computer Vision", "Vite"],
    steps: undefined as string[] | undefined,
    images: undefined as { src: string; alt: string; label: string }[] | undefined,
  },
  {
    id: 3,
    title: "EmailCRM Autopilot",
    kind: "Automation",
    description: "A daily outreach loop that syncs my inbox and drafts replies and cold emails into an approval queue. Python owns Gmail and the filesystem, Claude handles judgment, and nothing sends without my approval.",
    githubUrl: "https://github.com/Verma0118/email-autopilot" as string | null,
    demoUrl: undefined as string | undefined,
    tags: ["Python", "Gmail API", "React", "Claude"],
    steps: undefined as string[] | undefined,
    images: undefined as { src: string; alt: string; label: string }[] | undefined,
  },
  {
    id: 4,
    title: "TVC Simulator",
    kind: "Simulation",
    description: "Thrust Vector Control simulator built in Python. Models gimbal-actuated rocket engine dynamics for attitude control during powered flight.",
    githubUrl: "https://github.com/Verma0118/TVC_Simulator_V1" as string | null,
    demoUrl: undefined as string | undefined,
    tags: ["Python", "Simulation", "Controls", "Aerospace"],
    steps: undefined as string[] | undefined,
    images: undefined as { src: string; alt: string; label: string }[] | undefined,
  },
];

// Simulation & analysis projects, MATLAB / Simulink, no GitHub repo
export const simulationProjects = [
  {
    id: 4,
    title: "Interceptor UAV Stress Analysis Campaign",
    category: "MATLAB PDE Toolbox and FEA",
    dateRange: "2026",
    featured: true,
    description: "Wrote the FEA deliverable for the Haylon interceptor team: the load cases, the PLA material model, and the mesh and safety-factor standard every developer had to meet in MATLAB PDE Toolbox. Reviewed all five part studies, caught the camera mount sitting at a 0.99 safety factor under a 35 m/s side impact, and turned the fillet and wall-thickness findings into the V2 airframe.",
    tags: ["MATLAB", "FEA", "Load Cases", "Design Review", "NOBE"],
    link: { href: "/haylon-fea#analysis", label: "Read the full analysis" },
    images: [
      { src: "/projects/fea/camera-stress.png", alt: "Von Mises stress plot of the camera mount under side impact, peaking near PLA yield at the attachment corner", label: "Camera mount" },
      { src: "/projects/fea/fuselage-stress.png", alt: "Von Mises stress plot of the fuselage at full throttle with peak stress at the arm tab roots", label: "Fuselage" },
      { src: "/projects/fea/winglet-stress.png", alt: "Von Mises stress plot of the winglet under 35 meter per second airflow", label: "Winglet" },
      { src: "/projects/fea/electronics-stress.png", alt: "Von Mises stress plot of the electronics mounting plate at a 5 g landing load, with peak stress at the screw hole edges", label: "Electronics" },
      { src: "/projects/fea/nacelle-stress.png", alt: "Von Mises stress plot of the nacelle under the preliminary motor load", label: "Nacelle" },
    ],
  },
  {
    id: 1,
    title: "Cascaded Flight Controller for Pitch, Roll, and Yaw",
    category: "Simulink and Controls",
    dateRange: "2026",
    description: "Built a multi-axis PID attitude-control system in Simulink from first principles, derived plant transfer functions from Newton's second law, tuned via manual and Ziegler-Nichols methods, then restructured pitch into a cascaded inner-rate/outer-angle architecture matching real flight-controller designs (Betaflight, PX4). Diagnosed and fixed derivative-kick and noise-amplification issues by isolating root cause (excessive D gain) rather than patching with filters, and validated disturbance rejection against injected wind-gust and sensor-noise models.",
    tags: ["Simulink", "PID Control", "MATLAB", "Controls Theory"],
    images: [
      { src: "/projects/simulink-response.png", alt: "Plot of the pitch angle response to a step command with sensor noise and a wind disturbance", label: "Response" },
      { src: "/projects/simulink-diagram.png", alt: "Simulink block diagram of the cascaded angle and rate controller with sensor noise and wind injection", label: "Block diagram" },
    ],
  },
  {
    id: 2,
    title: "CAD-to-FEA Pipeline for a NACA 0012 Airfoil",
    category: "MATLAB PDE Toolbox and FEA",
    dateRange: "2026",
    description: "Generated NACA 0012 airfoil geometry programmatically in MATLAB, built the 3D solid in Fusion 360, and imported it into MATLAB's Structural Mechanics FEA solver for stress/displacement analysis under applied load. Ran a formal mesh convergence study, caught a stress singularity at an unfilleted corner, and corrected it through CAD redesign, then re-validated smooth convergence on the fixed geometry.",
    tags: ["MATLAB", "FEA", "Fusion 360", "Mesh Convergence"],
    images: [
      { src: "/projects/airfoil-profile.png", alt: "NACA 0012 airfoil profile plotted from the 4-digit equation", label: "Profile" },
    ],
  },
  {
    id: 3,
    title: "Hand-Validated Cantilever Bracket FEA",
    category: "MATLAB PDE Toolbox and FEA",
    dateRange: "2026",
    description: "Designed a dimensioned sheet-metal cantilever bracket and independently hand-calculated tip deflection and bending stress before simulating, then diagnosed a 10x discrepancy between hand calc and FEA by tracing it to an incorrect assumed load-face area, fixed by querying the true face area directly from the solved mesh. Reconciled the corrected FEA output against hand theory, attributing the remaining gap to bend-fillet compliance and hole stress concentration.",
    tags: ["MATLAB", "FEA", "Mechanics of Materials", "Fusion 360"],
    images: [
      { src: "/projects/cantilever-stress.png", alt: "von Mises stress contour on the cantilever bracket under a 50 newton load", label: "FEA result" },
      { src: "/projects/cantilever-drawing-v2.png", alt: "Dimensioned engineering drawing of the sheet-metal cantilever bracket", label: "Drawing" },
    ],
  },
];

// Class work, grouped by course. GLB files are in /public/glb/
export const classProjects = [
  {
    id: 1,
    code: "AE 140",
    name: "Introduction to CAD for Aerospace Engineers",
    models: [
      { id: 1,  name: "Chapter 7 Exercise 2",  glbFileUrl: "/glb/c07exe2.glb" },
      { id: 2,  name: "Chapter 7 Tutorial 3",  glbFileUrl: "/glb/c07tut3.glb" },
      { id: 3,  name: "Chapter 7 Tutorial 4",  glbFileUrl: "/glb/c07tut4.glb" },
      { id: 4,  name: "Chapter 10 Tutorial 1", glbFileUrl: "/glb/c10tut1.glb" },
      { id: 5,  name: "Chapter 10 Tutorial 2", glbFileUrl: "/glb/c10tut2.glb" },
      { id: 6,  name: "Homework 6 Model",         glbFileUrl: "/glb/hw06.glb" },
      { id: 7,  name: "Lava Lamp",                glbFileUrl: "/glb/lava-lamp.glb" },
      { id: 8,  name: "Spur Gear",                glbFileUrl: "/glb/gear.glb" },
      { id: 9,  name: "Front Sprocket",           glbFileUrl: "/glb/front-sprocket.glb" },
      { id: 10, name: "UAV Design v2",            glbFileUrl: "/glb/uav-v2.glb" },
    ],
  },
];

// Haylon interceptor FEA (Deliverable 6). Source: Interceptor_UAV_FEA_Summary.pdf, Nov 2026.
// Rendered at /haylon-fea. status: "pass" | "flag" | "preliminary"
export type FeaStatus = "pass" | "flag" | "preliminary";

export const haylonFea = {
  title: "Interceptor Structural Analysis",
  route: "/haylon-fea",
  intro:
    "Deliverable 6 of the Haylon interceptor build. I wrote the deliverable and rubric, each developer ran a MATLAB PDE Toolbox stress simulation on the part they designed, and I reviewed and compiled the results. The fillet recommendations from this round went straight into Interceptor V2.",
  assumptions: [
    { value: "PLA", label: "Material, 3D printed" },
    { value: "3,500 MPa", label: "Young's modulus" },
    { value: "0.36", label: "Poisson's ratio" },
    { value: "50 MPa", label: "Yield strength" },
    { value: "2 mm", label: "Mesh element size" },
    { value: "2.0", label: "Required safety factor" },
  ],
  parts: [
    {
      id: "fuselage",
      name: "Fuselage Body",
      peakStress: "1.01 MPa",
      safetyFactor: "49.5",
      status: "pass" as FeaStatus,
      statusLabel: "Pass",
      summary:
        "The cylindrical central structure. It holds the battery through two strap-slot blocks and carries the four arms on bolted mounting tabs, so every load on the drone passes through it.",
      loadCase: "Full throttle",
      loadDetail:
        "Battery strap-slot blocks fixed, since they react the lift load in flight. Load applied at the 8 arm bolt holes: max thrust from four iFlight XING2 1404 motors at 100% throttle, 4.80 N each and 19.19 N total, giving a traction of 0.0857 MPa over 224.03 mm².",
      metrics: [
        { label: "Max von Mises stress", value: "1.01 MPa" },
        { label: "Max principal strain", value: "5.58e-4" },
        { label: "Max displacement", value: "0.0093 mm" },
        { label: "Safety factor", value: "49.5" },
      ],
      images: [
        { src: "/projects/fea/fuselage-stress.png", alt: "Von Mises stress plot of the fuselage at full throttle with peak stress at the arm tab roots", caption: "Von Mises stress. Peak of about 1.0 MPa at the arm tab roots where they meet the tube wall." },
        { src: "/projects/fea/fuselage-setup.png", alt: "Fuselage load setup with loaded arm bolt holes in red and fixed battery strap blocks in blue", caption: "Load setup. Red marks the loaded arm bolt holes, blue marks the fixed strap-slot blocks." },
        { src: "/projects/fea/fuselage-displacement.png", alt: "Displacement plot of the fuselage at full throttle viewed along the tube", caption: "Displacement, viewed along the tube. Max 0.0093 mm at the tab farthest from the strap slots." },
      ],
      verdict:
        "Peak stress sits at the base of the arm tabs, where each tab acts like a short cantilever and the sharp corner concentrates bending. At 1.01 MPa against 50 MPa yield, the fuselage has a 49x margin at full throttle. The hard-landing case is still to be run.",
      improvements: [
        "Fillet the tab roots (1 to 2 mm radius) where each arm tab meets the tube wall.",
        "Add gussets or move the strap slots so the four arms share load more evenly.",
        "Consider thinner walls or lower infill once the hard-landing case confirms margin.",
      ],
    },
    {
      id: "electronics",
      name: "Electronics Mounting Plate",
      peakStress: "0.016 MPa",
      safetyFactor: "> 2,000",
      status: "pass" as FeaStatus,
      statusLabel: "Pass",
      summary:
        "Mounts the ESP32 and SpeedyBee flight controller inside the nose cap. Two screws into heat-set inserts hold it to the cap, and four printed standoffs run between the two plates for rigidity.",
      loadCase: "5 g hard landing",
      loadDetail:
        "Electronics stack of about 20 g at 5 g gives 0.981 N, applied as a downward traction of 0.00520 MPa over the two screw-hole faces (188.476 mm²).",
      metrics: [
        { label: "Max von Mises stress", value: "0.016 MPa" },
        { label: "Safety factor", value: "> 2,000" },
        { label: "Standoffs", value: "Not modeled" },
      ],
      images: [
        { src: "/projects/fea/electronics-stress.png", alt: "Von Mises stress plot of the electronics mounting plate with peak stress at the screw hole edges", caption: "Von Mises stress at 5 g. Peak at the screw-hole edges, scale x10⁻³ MPa." },
      ],
      verdict:
        "The plate deforms in the direction the standoffs will resist, so real stiffness is well above the simulation. The only concern is the screw-hole edges, which are already filleted.",
      improvements: [
        "Re-run with the standoffs modeled as rigid supports for a tighter safety factor.",
        "Keep the screw-hole fillet radius on reprints and watch those edges in physical testing.",
      ],
    },
    {
      id: "winglet",
      name: "Winglet",
      peakStress: "0.0248 MPa",
      safetyFactor: "2,013",
      status: "pass" as FeaStatus,
      statusLabel: "Pass",
      summary:
        "Teardrop-shaped pieces that connect the fuselage to the motor nacelles, attached with two screws into heat-set inserts. In flight the top face takes aerodynamic pressure from forward travel.",
      loadCase: "Airflow at 35 m/s",
      loadDetail:
        "Dynamic pressure ½ρv² = 750 Pa, times a 1.2 drag factor for 900 Pa. Applied only to faces pointing into the flow with a custom windLoad function, over 872.6 mm² for a total of 0.79 N.",
      metrics: [
        { label: "Max von Mises stress", value: "0.0248 MPa" },
        { label: "Max principal strain", value: "9.42e-6" },
        { label: "Max displacement", value: "1.49e-4 mm" },
        { label: "Safety factor", value: "2,013" },
      ],
      images: [
        { src: "/projects/fea/winglet-stress.png", alt: "Von Mises stress plot of the winglet under 35 meter per second airflow with peak at the top corners", caption: "Von Mises stress. Peak of about 0.0248 MPa at the top attachment corners." },
        { src: "/projects/fea/winglet-displacement.png", alt: "Displacement plot of the winglet with the largest displacement at the base near the motor attachment", caption: "Displacement. Peak 1.49e-4 mm at the base near the motor attachment." },
      ],
      verdict:
        "A safety factor above 2,000 under flight loads. The stress peak at the sharp attachment corners is mesh-dependent but negligible, and it is the reason V2 fillets those corners and redesigns the winglet adapter.",
      improvements: [
        "Fillet the attachment corners (1 to 2 mm) to remove mesh-sensitive stress concentrations.",
        "Wall thickness can come down to save weight, the margin easily absorbs it.",
      ],
    },
    {
      id: "camera",
      name: "Camera Mount",
      peakStress: "50.26 MPa",
      safetyFactor: "0.99",
      status: "flag" as FeaStatus,
      statusLabel: "Flag, reinforce",
      summary:
        "Sits on top of the nose cap, held by two screws into heat-set inserts, and protects the forward camera during intercept collisions. Reusing the drone depends on this part surviving impact.",
      loadCase: "Side impact at 35 m/s",
      loadDetail:
        "Drone mass of 0.25 kg stopping from 35 m/s in 5 ms gives 1,750 N, applied sideways over the 107 mm² side face as a 16.36 MPa traction. A deliberately conservative worst case.",
      metrics: [
        { label: "Max von Mises stress", value: "50.26 MPa" },
        { label: "Max principal strain", value: "0.0250" },
        { label: "Max displacement", value: "0.0433 mm" },
        { label: "Safety factor", value: "0.99" },
      ],
      images: [
        { src: "/projects/fea/camera-stress.png", alt: "Von Mises stress plot of the camera mount under side impact with peak near 50 megapascals at the attachment corner", caption: "Von Mises stress under a 1,750 N side impact. Peak of about 50.3 MPa at the attachment corner, right at PLA yield." },
        { src: "/projects/fea/camera-displacement.png", alt: "Displacement plot of the camera mount with peak displacement at the protruding side face", caption: "Displacement. Peak 0.04 mm at the protruding side face." },
      ],
      verdict:
        "The one part that failed the check. At 50.26 MPa it sits right at PLA's 50 MPa yield, because the impact lands on an unsupported face with only the screw holes reacting it. It has to be reinforced before high-speed impact testing. The airframe has since hovered, which says nothing about how it survives an impact.",
      improvements: [
        "Fillet all external edges (2 to 3 mm). The mount is currently fully square.",
        "Widen the contact face across the full side so impact spreads into more material.",
        "Add wall thickness or ribs on the side face to raise the section modulus.",
        "Print it in PETG or ABS for better impact toughness, since it sits in the collision path.",
      ],
    },
    {
      id: "nacelle",
      name: "Nacelle",
      peakStress: "0.977 MPa",
      safetyFactor: "51.2",
      status: "preliminary" as FeaStatus,
      statusLabel: "Pass, preliminary",
      summary:
        "Houses the motor at the tip of each arm and passes motor torque and thrust reaction into the arm assembly.",
      loadCase: "Preliminary surface traction",
      loadDetail:
        "Mounting surface fixed, 0.05 MPa traction applied in the -Z direction. A placeholder load, not yet tied to real motor thrust or torque.",
      metrics: [
        { label: "Max von Mises stress", value: "0.977 MPa" },
        { label: "Max principal strain", value: "5.01e-4" },
        { label: "Max displacement", value: "0.0033 mm" },
        { label: "Safety factor", value: "51.2" },
      ],
      images: [
        { src: "/projects/fea/nacelle-stress.png", alt: "Von Mises stress plot of the nacelle under the preliminary load with peak near 0.98 megapascals", caption: "Von Mises stress under the preliminary load. Peak of about 0.977 MPa." },
        { src: "/projects/fea/nacelle-displacement.png", alt: "Displacement plot of the nacelle under the preliminary load with max 0.0033 millimeters", caption: "Displacement under the same load. Max 0.0033 mm." },
      ],
      verdict:
        "Passes the preliminary load, but that does not yet prove the nacelle survives full motor thrust or torque at the screw holes. A second load case is required.",
      improvements: [
        "Compute the real traction from iFlight XING2 1404 thrust data and re-run.",
        "Add a motor-torque case at the screw holes.",
        "Repair the arm and motor-mount STL geometry, then run a finer mesh to rule out mesh artifacts.",
        "Fillet sharp transitions and thicken the walls around attachment points.",
      ],
    },
  ],
};

// Build log for the Haylon interceptor, from the team engineering journal.
// Newest entry first. changes and statusNote are optional.
export type BuildPhoto = { src: string; alt: string; caption: string; wide?: boolean };

export type BuildEntryData = {
  id: string;
  entry: string;
  date: string;
  title: string;
  intro: string;
  workCompleted: string[];
  photos: BuildPhoto[];
  video?: { src: string; poster: string; label: string; description: string; caption: string };
  problems?: { problem: string; happened: string; fix: string }[];
  /** A headline result inside an entry, shown above its photos. id is a hash target. */
  milestone?: {
    id: string;
    label: string;
    title: string;
    date: string;
    body: string;
    facts: { label: string; value: string }[];
    photo: { src: string; alt: string; caption: string };
    /** Portrait clip, shown beside the photo. Silent, so description is required. */
    video?: { src: string; poster: string; label: string; description: string };
  };
  changes?: { part: string; change: string }[];
  statusNote?: string;
};

export const haylonBuildEntries: BuildEntryData[] = [
  {
    id: "entry-4",
    entry: "Entry 4",
    date: "December 2026, in progress",
    title: "ESP32 bring-up and camera integration",
    intro:
      "With the airframe flying, the remaining hardware task is the onboard camera. The team replaced the analog AKK BA3 specified at kickoff with an OV2640 module on the ESP32-WROOM-32 companion board. The ESP32 itself now programs and runs. The camera has not produced a validated image yet: the harness pinout and the board's clock and supply needs are checked before power goes on, and capture and tracking results will be reported separately.",
    workCompleted: [
      "December 22: connected the ESP32 over USB through its CP2102 interface, installed the Espressif Arduino package, and compiled and uploaded a test program that prints a diagnostic line every second at 115200 baud, confirmed in the Serial Monitor.",
      "Laid out the jumper harness from the OV2640 module to the ESP32. Its pinout, clock and supply are still being verified, so the camera's image path is not yet proven.",
    ],
    photos: [
      {
        src: "/projects/build/e4-esp32-camera-harness.jpg",
        alt: "An ESP32 board on a wooden bench with a bundle of colored jumper wires running in an arc down to a small OV2640 camera module and lens",
        caption: "The planned bench harness from the OV2640 camera module to the ESP32, before power is applied.",
      },
    ] as BuildPhoto[],
  },
  {
    id: "entry-3",
    entry: "Entry 3",
    date: "December 2026, first hover December 21",
    title: "Receiver, Betaflight, and a first hover",
    intro:
      "Entry 3 took the wired airframe from Entry 2 to a drone that arms, spins all four motors under Betaflight, and holds a stable hover. The work ran along three threads: the FlySky FS-iA6B receiver went in and was verified, the flight controller was configured from a fresh Betaflight install, and a stuttering motor was traced to deformed stator windings and repaired. On December 21 the assembled airframe lifted off under pilot control.",
    milestone: {
      id: "first-hover",
      label: "Milestone",
      title: "First stable hover",
      date: "December 21, 2026",
      body: "The fully assembled V2 airframe held its first stable hover under pilot control. Getting there took one more round of troubleshooting: controller alignment, motor mapping, propeller and motor mounting checks, transmitter centering, and an accelerometer calibration.",
      facts: [
        { label: "Control", value: "Pilot, by radio" },
        { label: "Throttle", value: "About 50%, pilot estimate, not logged" },
        { label: "Not yet shown", value: "The wider flight envelope and autonomous flight" },
      ],
      photo: {
        src: "/projects/build/e3-first-hover.jpg",
        alt: "The black and red interceptor hovering in mid-air in a room, fuselage upright, with its four red-capped motor nacelles and spinning propellers below the winglet arms",
        caption: "The V2 interceptor in its first stable hover, December 21.",
      },
      video: {
        src: "/projects/build/e3-first-hover.mp4",
        poster: "/projects/build/e3-first-hover-poster.jpg",
        label: "The interceptor hovering under pilot control",
        description:
          "Silent clip, 8 seconds. The interceptor hangs in the air in front of a door, fuselage upright, holding position under pilot control with a slow drift side to side.",
      },
    },
    workCompleted: [
      "Bundled and taped the loose motor and power leads so the receiver and its two antennas fit inside the fuselage.",
      "Bench-tested the receiver on three AA cells (about 4.5 V, inside its 4.0 to 8.4 V range), confirmed the pinout with jumper wires, then soldered the i-BUS signal to the R6 pad on UART6.",
      "Configured Betaflight by hand, from the receiver protocol and arm switch to the board alignment, then repaired motor 3 and corrected the motor directions until all four pushed air down.",
    ],
    photos: [
      {
        src: "/projects/build/e3-cable-management.jpg",
        alt: "Hands bundling and taping the motor and power leads that hang out of the open end of the black fuselage, with an XT30 connector and red motor nacelles visible",
        caption: "Bundling and taping the loose leads so the receiver and antennas fit inside the fuselage.",
      },
      {
        src: "/projects/build/e3-receiver-aa-test.jpg",
        alt: "Two people holding a FlySky receiver wired to three AA batteries taped in series, with the FS-i6 transmitter at the bottom of the frame",
        caption: "Bench power check. Three AA cells in series confirm the receiver turns on at its rated voltage.",
      },
      {
        src: "/projects/build/e3-receiver-jumper-pinout.jpg",
        alt: "Jumper wires running from the FS-iA6B receiver up to the flight controller pads at the open top of the upright interceptor, held in place by two people",
        caption: "Jumper wires from the receiver to the flight controller pads, confirming the pinout before soldering.",
      },
      {
        src: "/projects/build/e3-receiver-soldered.jpg",
        alt: "The upright interceptor with the FS-iA6B receiver hanging against the fuselage, its red LED lit, and the battery connected beside it",
        caption: "Receiver soldered to the flight controller. The solid red LED shows it powered and bound.",
      },
      {
        src: "/projects/build/e3-motor3-desoldered.jpg",
        alt: "The interceptor lying on its side on a workbench with its motors exposed and the ESC pulled out beside it, while teammates work in the background",
        caption: "Motor 3 desoldered from the ESC to isolate the fault.",
      },
      {
        src: "/projects/build/e3-motor3-resoldered.jpg",
        alt: "A hand holding the interceptor while a soldering iron joins the stripped, extended blue motor leads held in a helping-hands clip",
        caption: "Motor 3's extended leads stripped and resoldered with fresh splices.",
      },
      {
        src: "/projects/build/e3-motor3-stator-repair.jpg",
        alt: "Hands using tweezers and a tool to work on a small motor stator held in clips, with an opened motor bell and a red nacelle cap on the bench",
        caption: "Reseating the deformed stator windings that bound against the bell.",
      },
      {
        src: "/projects/build/e3-packing.jpg",
        alt: "Hands sliding the battery and wiring back into the open end of the black fuselage, with the motors and red nacelle tips around it",
        caption: "Packing the electronics, receiver and battery back into the fuselage.",
      },
    ] as BuildPhoto[],
    problems: [
      {
        problem: "Receiver bound but invisible",
        happened: "The transmitter showed a healthy link, yet Betaflight raised an RXLOSS flag. Serial RX was enabled on UART2 while the signal wire sat on R6.",
        fix: "Serial RX moved to UART6.",
      },
      {
        problem: "i-BUS missing from the firmware",
        happened: "The receiver menu was locked to CRSF, because the Betaflight cloud build only included that protocol.",
        fix: "Reflashed with IBUS added, then UART6 and the IBUS provider set again.",
      },
      {
        problem: "Board mounted vertically",
        happened: "The stack stands upright in the nose, so the accelerometer read about 80 degrees of pitch on a level airframe and blocked arming.",
        fix: "align_board_pitch = 90 in the CLI, then an accelerometer calibration with the stack fully seated.",
      },
      {
        problem: "Flight controller went dead",
        happened: "After resoldering the receiver, the board showed no LEDs on battery or USB. Solder residue had bridged the neighboring GND and 5 V pads.",
        fix: "Residue cleared, board recovered. Continuity check between 5 V and GND before power on that pad row.",
      },
      {
        problem: "Motor 3 stuttered",
        happened: "It started and stopped while the other three spun clean. Fresh solder joints and splices did not help, and the bell dragged by hand.",
        fix: "Several stator windings had wrapped back over themselves. Reseated them, and the motor spun up cleanly.",
      },
      {
        problem: "Three motors spun backwards",
        happened: "On the first props-on test motor 3 pushed the airframe up while motors 1, 2 and 4 pulled it down.",
        fix: "Spin direction of motors 1, 2 and 4 reversed in Betaflight.",
      },
    ],
  },
  {
    id: "entry-2",
    entry: "Entry 2",
    date: "November 10, 2026",
    title: "Electronics in, and the first full assembly",
    intro:
      "The V2 parts came off the printer and the build moved from fitting plastic to wiring a drone. One session took the interceptor from loose subassemblies to a fully wired airframe with every screw torqued down: motors into the winglet arms, the four-in-one ESC soldered to all four motors, the flight controller stacked on the electronics mount, and the battery strapped into the fuselage.",
    workCompleted: [
      "Mounted the motors in the winglet arms and dry-fitted the ESC stack, flight controller and battery before any solder went down.",
      "Soldered all four motor leads to the ESC, then wired the ESC to the flight controller and checked every joint.",
      "Extended the motor leads, reseated the electronics mount, and closed the airframe out with everything screwed down.",
    ],
    photos: [
      {
        src: "/projects/build/stack-dryfit-top.jpg",
        alt: "Interceptor subassemblies laid out on a bench before wiring: a four-in-one ESC with battery pigtail, a LiPo battery, the round white electronics plate, the black fuselage with a motor nacelle, and four winglet arms with motors fitted",
        caption: "Everything laid out before a single joint was soldered: ESC, battery, electronics plate, fuselage, and the four winglet arms with their motors.",
      },
      {
        src: "/projects/build/mount-assembled-unwired.jpg",
        alt: "The electronics mount assembled and standing on the red nose base, with the flight controller and pin headers stacked on the plate and no wiring attached yet",
        caption: "Electronics mount assembled and standing on the nose base, flight controller stacked, still unwired.",
      },
      {
        src: "/projects/build/esc-before-solder.jpg",
        alt: "A four-in-one ESC board with its battery pigtail lying on the bench next to a fuselage nacelle and an arm, motor leads not yet attached",
        caption: "The ESC before any motor leads went on.",
      },
      {
        src: "/projects/build/esc-motor-solder.jpg",
        alt: "Hands soldering motor leads onto the pads of the four-in-one ESC, with the soldering iron and the airframe arms on the bench",
        caption: "Soldering the four motor leads onto the ESC pads.",
      },
      {
        src: "/projects/build/mount-first-fit.jpg",
        alt: "First attempt at seating the electronics mount in the fuselage, with the soldered ESC wiring loose and the stack standing proud of the body at an angle",
        caption: "First try at seating the mount with the soldered wires attached. The stack would not sit down, and the flight controller's USB port ended up buried.",
      },
      {
        src: "/projects/build/motor-wires-extended.jpg",
        alt: "The ESC held in a soldering stand while the motor leads are stripped and extended, with parts bins, solder and the iron on the workbench",
        caption: "Motor leads stripped and extended so the stack could sit lower and the USB port stayed reachable.",
      },
      {
        src: "/projects/build/assembled-top.jpg",
        alt: "Top view of the finished interceptor, with the round white top plate screwed down and four arms carrying red motors and propellers",
        caption: "Top view, rewired with the extended leads and every screw driven home.",
      },
      {
        src: "/projects/build/assembled-front.jpg",
        alt: "Front view of the fully assembled interceptor standing upright on its red landing legs, with the black fuselage body, four arms and red motor caps",
        caption: "The fully assembled interceptor standing on its own legs.",
      },
      {
        src: "/projects/build/winglet-motors-bottom.jpg",
        alt: "View of the lower half of the interceptor showing the red body section and the four motors mounted in the winglet arms with propellers fitted",
        caption: "The bottom half, with all four motors seated in the winglet arms.",
      },
    ] as BuildPhoto[],
    video: {
      src: "/projects/build/fc-esc-soldered.mp4",
      poster: "/projects/build/fc-esc-soldered-poster.jpg",
      label: "Flight controller and ESC wired into the airframe",
      description:
        "Silent clip, 31 seconds. The assembled interceptor is turned on the bench to show the finished solder work: the four motor leads landing on the ESC, the ESC-to-flight-controller run, and the battery lead clear of the arms.",
      caption: "Walkaround of the finished solder work. Silent, 31 seconds.",
    },
    problems: [
      {
        problem: "Electronics mount would not seat",
        happened: "With the ESC soldered up, the wiring bundle was too short and too stiff to fold, so the stack stood proud of the fuselage.",
        fix: "Motor leads stripped and extended, giving the bundle enough slack to route around the stack and let it drop in.",
      },
      {
        problem: "Flight controller USB port buried",
        happened: "In the first fit the USB port faced into the body, so reflashing meant pulling the whole stack back out.",
        fix: "The extended leads let the stack be reseated with the port clear, so the board can be flashed with the drone assembled.",
      },
    ],
  },
  {
    id: "entry-1",
    entry: "Entry 1",
    date: "November 1, 2026",
    title: "From CAD to parts in hand",
    intro:
      "The project moved from CAD to physical parts on November 1. Every item on the BOM arrived, assembly started, and the first fall tests broke the original winglet adapter. The fixes written up in that session are what became the V2 airframe.",
    workCompleted: [
      "Received every part on the BOM and staged the first full build session.",
      "Started installation, with everyone getting hands-on practice on the soldering iron and heat-set inserts.",
      "Widened the ESP32 slots on the old holder to test-fit the board and see how much the electronics bay had to change.",
    ],
    photos: [
      {
        src: "/projects/build/parts-kit.jpg",
        alt: "Printed interceptor parts laid out on a cutting mat, including red mounting plates, the black fuselage, four arms, and red nose cones",
        caption: "The printed part set laid out before assembly.",
        wide: true,
      },
      {
        src: "/projects/build/airframe-front.jpg",
        alt: "Assembled interceptor fuselage standing upright with two arms and red nose cones fitted to the nacelles",
        caption: "Fuselage and arms assembled, nose cones fitted to the nacelles.",
      },
      {
        src: "/projects/build/airframe-top.jpg",
        alt: "Top view of the assembled interceptor frame showing four arms, red nose cones, and the open electronics bay at the center",
        caption: "Top view. The electronics bay sits open at the center of the fuselage.",
      },
      {
        src: "/projects/build/build-session.jpg",
        alt: "Printed interceptor parts staged across a cutting mat on a workbench during a build session",
        caption: "Parts staged on the bench during the first build session.",
        wide: true,
      },
    ] as BuildPhoto[],
    problems: [
      {
        problem: "Heat-set insert holes too small",
        happened: "Inserts went in hard and not always straight.",
        fix: "Every insert hole set to a 3.70 mm inner diameter.",
      },
      {
        problem: "Electronics holder does not fit the ESP32",
        happened: "Our boards have no mounting holes, and the pin headers hit the plate.",
        fix: "New modular electronics bay sized for our ESP32.",
      },
      {
        problem: "Winglet male adapter on the fuselage",
        happened: "Snapped off too easily and did not survive fall tests.",
        fix: "Four-wall design with a hollow center and thicker walls.",
      },
    ],
    changes: [
      { part: "Winglet male adapter", change: "Four walls around a hollow center, every wall thickened and the base filleted." },
      { part: "Winglet adapter hole", change: "Opened from 5.0 mm to 6 mm on the fuselage." },
      { part: "Winglets", change: "Thicker for strength." },
      { part: "Electronics bay", change: "Redesigned around our ESP32, with chamfered standoff screw holes so the screws sit flush." },
      { part: "Heat-set insert holes", change: "3.70 mm inner diameter on every part." },
      { part: "Landing gear", change: "Filleted." },
    ],
    statusNote:
      "Each of these changes went into the next print round, and the four-wall adapter is what Entry 2 was assembled from.",
  },
];

// Reviews with Haylon's founder, from the project paper (sections 2.4 and 4)
// and the slides shown at each. Newest first. Rendered as the third tab on
// /haylon-fea; #reviews or a review id opens it.
export type ReviewSlide = { src: string; alt: string; caption: string };

export const haylonReviews: { id: string; name: string; date: string; summary: string; points: string[]; slides: ReviewSlide[] }[] = [
  {
    id: "final-review",
    name: "Final presentation",
    date: "December 13, 2026, NOBE Illinois showcase",
    summary:
      "The end-of-semester review picked up where the midpoint left off: a recap of Version 1, the build timeline, the tracking software, the structural analysis, the assembly and integration work, the Version 2 changes, and a motor test.",
    points: [
      "Version 2 changes: a new winglet connection, a reinforced tail base, resized heat-set insert holes, and chamfered screw holes in the electronics mount.",
      "Tracking software framed in three stages: detect the target in the camera view, locate it relative to the interceptor, and compute the path to intercept it.",
      "Three deliverables to Haylon: the assembled drone with all core electronics, a vision model that targets a set object and solves the intercept path in real time, and the project paper.",
    ],
    slides: [
      {
        src: "/projects/reviews/final-timeline.jpg",
        alt: "Slide titled Timeline and Deliverables: a timeline from October to December with photos and milestones, from MATLAB stress simulations on October 25 through initial assembly, rewiring and final assembly with the camera on December 6",
        caption: "Build timeline, October through December.",
      },
      {
        src: "/projects/reviews/final-v2-key-changes.jpg",
        alt: "Slide titled V2 Key Design Changes: an exploded render of the interceptor flanked by four callouts for the winglet connection, the tail base, the heat-set insert size and the chamfered screw holes",
        caption: "The four Version 2 design changes.",
      },
      {
        src: "/projects/reviews/final-tracking-software.jpg",
        alt: "Slide titled Autonomous Tracking Software: a live camera frame locking onto a small drone held by a person, with distance, bearing and time-to-intercept readouts, above a Detect, Locate, Intercept flow",
        caption: "Detect, locate and intercept stages of the tracking software.",
      },
      {
        src: "/projects/reviews/final-what-haylon-gets.jpg",
        alt: "Slide titled What Haylon Gets, with three panels: the assembled drone for hardware, a simulation screenshot for software, and the project paper for documentation",
        caption: "What Haylon receives at the end of the semester.",
      },
    ],
  },
  {
    id: "midpoint-review",
    name: "Midpoint review",
    date: "October 2026",
    summary:
      "Held halfway through the semester, before any part was printed. The team walked Haylon through the client objectives, the four competition designs, the three features carried into the final airframe, and the Version 1 highlights.",
    points: [
      "First live demo of the tracking software: the camera locks onto the BETAFPV Pavo Femto test drone and overlays distance, bearing and time to interception.",
      "Plan for the second half: manufacture and wire the final design, fly it to test Haylon's battery, and record an intercept demo.",
      "Software plan: train the detection model on hundreds of real drone images, steer the drone from the onboard camera, and improve depth accuracy.",
    ],
    slides: [
      {
        src: "/projects/reviews/midpoint-software-demo.jpg",
        alt: "Slide titled Software, Tracking and Interception: a camera frame with a green lock box on a small drone held up by a person, and a sidebar reading distance 1.03 meters, intercept in 0.20 seconds, confidence 70 percent",
        caption: "The tracking HUD demo shown at the midpoint.",
      },
    ],
  },
];

// The current main project's paper, shown as a page stack in the story act.
// Source: NOBE_X_Haylon_Technologies__Project_Paper, working draft, Dec 23 2026.
// Page images are rendered from the PDF at 110 dpi (pdftoppm), 935 x 1210.
export type PaperPage = { src: string; page: number; label: string; alt: string };

export const currentPaper = {
  title: "NOBE X Haylon Technologies: UAV Interceptor Project Paper",
  status: "Working draft, December 23, 2026",
  pageCount: 32,
  pdfUrl: "/papers/haylon-interceptor-paper.pdf",
  pages: [
    {
      src: "/papers/paper-dec23-p1.jpg",
      page: 1,
      label: "Abstract",
      alt: "Page 1 of the project paper: the title, author list, and abstract covering the interceptor's design, fabrication, first hover on December 21, and five FEA studies",
    },
    {
      src: "/papers/paper-dec23-p22.jpg",
      page: 22,
      label: "First hover",
      alt: "Page 22 of the project paper: photos of the electronics being packed into the fuselage and the interceptor in its first hover, with the initial hover validation and ESP32 bench check sections",
    },
    {
      src: "/papers/paper-dec23-p29.jpg",
      page: 29,
      label: "Camera mount FEA",
      alt: "Page 29 of the project paper: the camera mount stress analysis under a 35 meter per second impact, with stress and displacement plots and the failed safety factor",
    },
  ] as PaperPage[],
};
