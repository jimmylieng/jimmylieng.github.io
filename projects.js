/* ============================================================
   EDIT THIS FILE to change what the site says.

   Add a picture: upload it next to this file, then list it:
                  photos: [{ src: "arm.jpg", alt: "Robotic arm link, SolidWorks render" }]
                  The first is the main picture. Extra ones become small thumbnails.
                  All are shown at 4:3. To show a whole image without cropping, add fit: "contain".
   Add a link:    links: [{ text: "View code", url: "https://github.com/you/repo" }]
   Add a project: copy one { ... } block, paste it, change the text.
   Status:        "Complete" goes under Projects. Anything else goes under Current Projects.
   ============================================================ */

const SITE = {
  email: "hl6686@nyu.edu",
  linkedin: "https://www.linkedin.com/in/jimmy-li-engineering/",
  github: "",       // e.g. "https://github.com/yourname"  (link appears once filled in)
  resume: ""        // e.g. "resume.pdf" after you upload it (button appears once filled in)
};

const PROJECTS = [
  {
    id: "robotic-arm",
    title: "Robotic Arm Link",
    status: "Complete",
    tools: "SolidWorks, SolidWorks Simulation",
    summary: "Structural design of the first link of a robotic arm carrying a 7 kg payload, with a mass limit of 650 g.",
    points: [
      "Designed a hollow, cross-braced 350 mm link in 6061-T6 aluminum, with six-bolt mounting patterns on both sides of each joint.",
      "Ran static FEA for two load cases: a 68.7 N remote load offset 300 mm, and a 44.6 N·m torque.",
      "Identified torque as the governing case and confirmed a safety factor of 3.8 against a requirement of 1.2."
    ],
    results: [["Minimum safety factor", "3.8"], ["Peak stress", "72 MPa"], ["Maximum deflection", "1.2 mm"], ["Mass", "648 g"]],
    photos: [
      { src: "arm-model.png", alt: "SolidWorks model of the hollow, cross-braced robotic arm link" },
      { src: "arm-stress.png", alt: "Von Mises stress plot of the robotic arm link under the torque load case, peak 72 MPa" },
      { src: "arm-displacement.png", alt: "Displacement plot under the torque load case, maximum 1.23 mm" }
    ],
    links: [],
    note: ""
  },
  {
    id: "arm-assembly",
    title: "Robotic Arm Assembly",
    status: "Complete",
    tools: "SolidWorks, assembly modeling, engineering drawings",
    summary: "Course project to build a complete robotic arm in SolidWorks from a set of engineering drawings.",
    points: [
      "Interpreted engineering drawings to model 10 unique parts, including the base, arm links, motors, gears and gripper.",
      "Assembled 16 components into the full arm, from the rotating base to the geared gripper.",
      "Produced an assembly drawing with an exploded view, numbered callouts and a bill of materials."
    ],
    results: [["Unique parts", "10"], ["Total components", "16"], ["Motors", "3"]],
    photos: [{ src: "arm-assembly.png", alt: "Exploded view drawing of the robotic arm assembly with numbered parts" }],
    links: [],
    note: ""
  },
  {
    id: "wheel-rim",
    title: "Automotive Wheel Rim",
    status: "Complete",
    tools: "SolidWorks, SolidWorks Simulation, 3D printing",
    summary: "Four-person design project for an ABS wheel rim carrying a 480 lb·in torque. I designed, modeled and analyzed one of four candidate designs and printed the selected one.",
    points: [
      "Designed a six-spoke rim with channel-section spokes that taper from 0.75 in at the hub to 0.55 in at the rim.",
      "Achieved the lowest spoke stress of the four designs, with a spoke safety factor of 4.0 under the Tresca criterion.",
      "Identified the overall peak stress of 4.38 ksi at a fixed bolt-hole edge as a constraint singularity, and probed the spokes separately.",
      "The team selected a simpler five-spoke design that was verified before the print deadline. I printed the final part."
    ],
    results: [["Peak spoke stress", "1.38 ksi"], ["Spoke safety factor", "4.0"], ["Safety factor at bolt-hole edge", "1.26"], ["Deflection at hub", "0.0032 in"]],
    photos: [
      { src: "rim-model.png", alt: "SolidWorks model of the six-spoke wheel rim" },
      { src: "rim-front.png", alt: "Front view of the rim showing the six tapered spokes" },
      { src: "rim-stress.png", alt: "Stress intensity plot of the six-spoke rim, with a probed spoke stress of 1.383 ksi" },
      { src: "rim-displacement.png", alt: "Displacement plot of the six-spoke rim" }
    ],
    links: [],
    note: ""
  },
  {
    id: "aluminum-cannon",
    title: "Machined Aluminum Model Cannon",
    status: "Complete",
    tools: "Lathe, drill press, sandblaster, calipers",
    summary: "Scale display model machined from solid aluminum stock to engineering drawings.",
    points: [
      "Turned a tapered barrel with raised bands and knurled the four wheels on a lathe.",
      "Drilled and assembled the barrel, stepped carriage and wheels, with a sandblasted finish.",
      "Inspected dimensions with calipers and re-machined features until all met drawing tolerances."
    ],
    results: [["Critical dimensions", "±0.005 in"], ["Material", "Aluminum"]],
    photos: [{ src: "cannon.jpg", alt: "Finished aluminum model cannon with a tapered barrel, stepped carriage and knurled wheels" }],
    links: [],
    note: ""
  },
  {
    id: "starlink-power",
    title: "Portable Starlink Power System",
    status: "Prototype in progress",
    tools: "Fusion 360, SolidWorks, 3D printing, DC wiring",
    summary: "Portable supply that runs a Starlink Mini from two Milwaukee M18 batteries inside a protective case.",
    points: [
      "Designed a dual-battery power path with back-feed protection and a low-voltage cutoff to prevent over-discharge.",
      "Modeled the enclosure from caliper measurements, printed a single-battery test version, and revised it after the first fit check.",
      "Designing self-locating mounts to secure the dish inside the case lid."
    ],
    results: [["Estimated runtime", "5.5 h"], ["Estimate basis", "Two 5 Ah packs, 27 W"], ["Low-voltage cutoff", "15.0 V"]],
    photos: [{ src: "starlink-case.jpg", alt: "CAD model of the open case, with the Starlink Mini mounted in the lid and the power box below" }],
    links: [],
    note: ""
  },
  {
    id: "gps-meter",
    title: "GPS Vehicle Performance Meter",
    status: "Prototype in progress",
    tools: "ESP32-S3, C++, GPS, SolidWorks",
    summary: "Windshield-mounted instrument that measures 0–60 mph acceleration time from GPS data.",
    points: [
      "Selected the GPS module and a round 1.75 in display for a gauge-style enclosure.",
      "Tested the timing code against simulated GPS noise. About 99% of simulated 0–60 mph runs met the accuracy target.",
      "Next step is hardware assembly and validation against a commercial meter."
    ],
    results: [["Accuracy target", "±0.05 s"], ["Testing to date", "Simulation"], ["Estimated parts cost", "$76"]],
    photos: [{ src: "gps-meter.jpg", alt: "CAD model of the gauge-style performance meter on its windshield mount" }],
    links: [],
    note: ""
  },
  {
    id: "chip-sorter",
    title: "Automated Chip Sorter and Counter",
    status: "In design",
    tools: "ESP32, color sensing, mechanism design",
    summary: "Tabletop machine that sorts a mixed stack of poker chips by color and counts the total.",
    points: [
      "Replaced an initial hopper-and-arm concept after identifying jamming and slow sorting.",
      "Developed a stack-fed concept with a color sensor and a five-position turntable.",
      "Specified spring-loaded output tubes with one-way latches to keep sorted stacks uniform."
    ],
    results: [["Chip size", "40 × 3.3 mm"], ["Colors sorted", "5"], ["Stage", "Digital model"]],
    photos: [{ src: "chip-sorter.jpg", alt: "CAD model of the chip sorter with a mixed stack loaded in the feed tube" }],
    links: [],
    note: ""
  }
];

const EXPERIENCE = [
  { role: "Owner and Operator", place: "Self-employed, mobile auto detailing", dates: "2025 – Present",
    text: "Operate a mobile detailing business across the New York metropolitan area, managing service, pricing, scheduling and product testing." },
  { role: "Information Technology Intern", place: "Tottenville High School", dates: "Jul – Aug 2025",
    text: "Maintained hardware and networked devices across 30+ classrooms. Identified a recurring cable-management failure and implemented a low-cost solution school-wide." },
  { role: "Software Engineer Intern", place: "Queens Homecare Agency", dates: "May – Aug 2024",
    text: "Developed Python automation for payroll, benefits verification and insurance data, reducing a manual process from about one week to several hours." },
  { role: "Shop Manager", place: "Rensselaer Student Auto Shop", dates: "Aug – Dec 2023",
    text: "Managed a single-bay shop servicing about three vehicles per shift. Diagnosed and repaired brake, gasket, ignition and fluid-system faults." }
];

// Logos are shown in same-size square boxes. Set logo to "" to show the initials instead.
const EDUCATION = [
  { role: "B.S. in Mechanical Engineering", initials: "NYU", logo: "logo-nyu.jpg", place: "New York University, Tandon School of Engineering", dates: "Expected May 2028", text: "" },
  { role: "Coursework in Computer Science", initials: "CSI", logo: "logo-csi.jpg", place: "College of Staten Island, CUNY", dates: "2024 – 2025", text: "" },
  { role: "Coursework in Aerospace Engineering", initials: "RPI", logo: "logo-rpi.jpg", place: "Rensselaer Polytechnic Institute", dates: "2020 – 2023", text: "" }
];

const SKILLS = [
  ["CAD and Analysis", "SolidWorks, SolidWorks Simulation (FEA), Siemens NX, Fusion 360"],
  ["Fabrication", "Lathe, drill press, band saw, belt sander, sandblaster, FDM 3D printing"],
  ["Programming and Electronics", "Python, C++, ESP32, Linux, Docker, DC wiring"]
];
