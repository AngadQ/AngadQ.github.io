// Main website content.
//
// To show or hide an entire page, change its `visible` value in `sections`.
// To hide one research item or project, change that item's `visible` value.
// To enable or disable its dedicated page, change its `detailPage` value.

export const profile = {
  name: 'Angad Singh Kochhar',
  shortName: 'Angad Kochhar',
  role: 'M.S. in Engineering, Robotics · Purdue University',
  location: 'West Lafayette, Indiana',
  about: [
    'I am a graduate student in Robotics at Purdue University, currently pursuing an M.S.E. with interests in reinforcement learning, multi-agent systems, embodied intelligence, robot learning, and autonomous systems.',
    `My background started in Mechanical & Automation Engineering, followed by more than four years of professional experience as an Assistant Mechanical Engineer and field engineer. I later moved into robotics, artificial intelligence, and autonomous systems through my graduate studies at Purdue.`,
    `I am currently a student researcher in Purdue's SCALE Robotics Lab, where I am working on a multi-agent reinforcement learning project inspired by research on emergent tool use. My work focuses on developing physics-based environments in MuJoCo and studying how simple rewards and learning algorithms can lead to complex agent behaviors.`,
    `I am especially interested in understanding how intelligent agents learn, interact with their environments, coordinate with other agents, and develop complex behaviors from simple objectives.`,
  ],
  portrait: '/media/Angad.jpg',
  email: 'kochhar.angad@gmail.com',
  github: 'https://github.com/AngadQ',
  linkedin: 'https://www.linkedin.com/in/angad-singh-kochhar/',
  resume: '/documents/Angad_Kochhar_Resume.pdf',
  cv: '/documents/Angad_Kochhar_CV.pdf',
};

export const sections = [
  { slug: 'education', label: 'Education', visible: true },
  { slug: 'experience', label: 'Experience', visible: true },
  { slug: 'research', label: 'Research', visible: true },
  { slug: 'projects', label: 'Projects', visible: true },
  { slug: 'activities', label: 'Activities', visible: false },
];

export const news = [
  {
    date: 'May 2026',
    text: 'Began research on emergent tool use in multi-agent reinforcement learning at the SCALE Robotics Lab.',
  },
  {
    date: 'Summer 2026',
    text: 'Developed and tested an autonomous Connect-4 demonstration with Boston Dynamics Spot.',
  },
  {
    date: 'Dec 2026',
    text: 'Expected graduation from the M.S. in Engineering program at Purdue University.',
  },
];

export const skills = [
  { category: 'Programming', items: 'Python, C/C++, MATLAB, Lua' },
  { category: 'Robotics & Simulation', items: 'MuJoCo, ROS 2, CoppeliaSim, Boston Dynamics Spot, UR5e' },
  { category: 'Machine Learning', items: 'PyTorch, YOLO, Random Forest, Reinforcement Learning' },
  { category: 'Embedded Systems', items: 'ESP32, Raspberry Pi, UWB, IMU, Arduino' },
];

export const education = [
  {
    degree: 'Master of Science in Engineering, Robotics / Interdisciplinary Engineering',
    institution: 'Purdue University · West Lafayette, Indiana',
    dates: 'Jan 2025 – expected Dec 2026',
    details: [
      'GPA: 3.84 / 4.00',
      'Selected coursework: Reinforcement Learning, Multi-Agent Autonomy & Control, Artificial Intelligence, Robotics Kinematics & Dynamics, Linear Algebra, Mechatronics, Embedded Systems, and Industrial IoT for Smart Manufacturing.',
    ],
  },
  {
    degree: 'Bachelor of Technology, Mechanical & Automation Engineering',
    institution: 'Guru Gobind Singh Indraprastha University · New Delhi, India',
    dates: 'Aug 2016 – Sep 2020',
    details: ['Graduated with 84.3%.'],
  },
];

export const experience = [
  {
    role: 'Assistant Mechanical Engineer',
    organization: 'Static Systems Electronics Pvt. Ltd. · Gurgaon, India',
    dates: 'Sep 2020 – Dec 2024',
    details: [
      'Supported the fabrication, fit, and installation of customized physical security equipment for government and private sector clients.',
      'Served as a field engineer, guiding installation teams and troubleshooting mechanical and installation issues.',
      'Coordinated with customers on equipment operation, installation requirements, and safe use.',
      'Supported NEMTEK electric fencing deployments after receiving manufacturer product training.',
    ],
  },
];

export type MediaImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type WorkLink = {
  label: string;
  href: string;
};

export type WorkDetailSection = {
  heading: string;
  paragraphs: string[];
};

export type ResearchItem = {
  slug: string;
  visible: boolean;
  featured: boolean;
  detailPage: boolean;
  title: string;
  organization: string;
  dates: string;
  summary: string;
  tools?: string[];
  thumbnail?: MediaImage;
  images?: MediaImage[];
  links?: WorkLink[];
  videoFile?: string;
  videoEmbedUrl?: string;
  details?: Array<string | WorkDetailSection>;
  highlights?: string[];
};

export const research: ResearchItem[] = [
  {
    slug: 'emergent-tool-use',
    visible: true,
    featured: true,
    detailPage: true,
    title: 'Predicting Emergent Strategies in multi-Agent Reinforcement learning',
    organization: 'SCALE Robotics Lab, Purdue University · Advisor: Prof. Rohan R. Paleja',
    dates: 'May 2026 – present',
    summary:
      'Investigating whether the emergence of complex strategies in multi-agent reinforcement learning can be predicted from agents\' interactions and learning dynamics. Building on prior research in emergent tool use, this project uses physics-based MuJoCo environments to study how agents develop behaviors through self-play, simple reward structures, and interactions with objects and other agents.',
    thumbnail: 
    {
      src: '/media/emergent/episode.gif',
      alt: 'Embergent Tool Use',
      caption: 'A visual representation of emergent tool use in a multi-agent environment.',
    },
    details: [
      'I am developing a configurable MuJoCo environment containing agents, physical objects, and interactive tools. The goal is to study how increasingly complex environments influence learned strategies and emergent interactions.',
      'The project is building toward experiments with Proximal Policy Optimization and systematic evaluation of the behaviors that agents discover.',
      {
        heading: 'Research Overview',
        paragraphs: [
          'Multi-agent reinforcement learning provides an interesting setting for studying how complex behaviors can emerge from interactions between relatively simple learning agents.',
          'Previous research on emergent tool use demonstrated that agents trained with simple objectives in physics-rich environments can develop increasingly sophisticated strategies through competition and interaction with their surroundings.',
          'My research builds on this idea, with a particular focus on understanding and predicting the emergence of strategies during learning.',
          'Rather than studying only the behaviors that agents eventually discover, I am interested in whether changes in their interactions, actions, and learning dynamics can provide early indications of which strategies may emerge next.',
        ],
      },
    ],
    highlights: [
      'Physics-based multi-agent environment design in MuJoCo',
      'Simple reward structures and PPO policies',
      'Analysis of emergent strategies and object interaction',
      'Ongoing research on predicting emergent behaviors from agent interactions and learning dynamics',
    ],
  },
  {
    slug: 'spot-connect-four',
    visible: true,
    featured: true,
    detailPage: true,
    title: 'Autonomous Connect-4 with Boston Dynamics Spot',
    organization: 'SCALE Robotics Lab, Purdue University · Faculty Advisor: Prof. Rohan R. Paleja',
    dates: 'May – Jul 2026',
    summary:
      'Developed an autonomous Connect-4 system using Boston Dynamics Spot, enabling the robot to play against a human opponent through computer vision, game-state estimation, and robotic manipulation. My work focused on integrating perception and decision-making with physical actions, improving manipulation reliability, and developing mechanisms to detect and recover from unsuccessful moves.',
    tools: ['Python', 'Boston Dynamics Spot', 'YOLO', 'AprilTags', 'Computer Vision', 'Robotic Manipulation', 'Minimax Algorithm'],
    thumbnail:
      {
        src: '/media/spot-connect-four/spot_thumbnail.jpg',
        alt: 'Boston Dynamics Spot playing Connect-4.',
      },
    images:[
      {
        src: '/media/spot-connect-four/spot_thumbnail.jpg',
        alt: 'Boston Dynamics Spot playing Connect-4.',
      },
      {
        src: '/media/spot-connect-four/spot_public.jpg',
        alt: 'Public shot taken during demonstration at Shively Club, Purdue University.',
      },
    ],
    links: [
      {
        label: 'Project video',
        href: 'https://www.youtube.com/watch?v=Wa7UEHQcdps',
      },
    ],
    videoEmbedUrl: 'https://www.youtube.com/embed/Wa7UEHQcdps',
    details: [
      {
        heading: 'Overview',
        paragraphs: [
          'This project focused on developing an autonomous Connect-4 system using Boston Dynamics Spot, a quadrupedal robot equipped with a robotic arm. The objective was to enable Spot to interact with a human opponent, recognize the state of a physical Connect-4 board, decide its next move, and manipulate game pieces to play autonomously.',
          'The system was developed at Purdue University\'s SCALE Robotics Lab as an interactive robotics demonstration. It combined computer vision, localization, game-playing algorithms, robotic manipulation, and automatic error recovery.',
        ],
      },
      {
        heading: 'My role and contributions',
        paragraphs: [
          'I joined a three-person team working on the project and subsequently took responsibility for much of the system\'s integration, testing, debugging, and improvement.',
          'My main contributions included integrating computer vision into the game-playing pipeline, calibrating the robot\'s interaction with the board, implementing mechanisms to detect unsuccessful manipulation attempts, and improving the reliability of the overall system.',
          'I also contributed to collecting and labeling image data for the YOLO perception model and integrated the trained model into the software pipeline.',
        ],
      },
      {
        heading: 'Perception and game-state estimation',
        paragraphs: [
          'Spot used its arm-mounted camera and a YOLO-based perception system to identify colored chips and empty positions on the Connect-4 board.',
          'The detected board state was converted into a matrix representation and passed to a minimax-based game-playing algorithm. The algorithm selected the next move, which was then translated into a physical column on the board.',
        ],
      },
      {
        heading: 'Localization and manipulation',
        paragraphs: [
          'AprilTags positioned below the Connect-4 board provided reference points for positioning Spot relative to its environment.',
          'Using these references, I calibrated locations for the chip pickup area and individual board columns. This allowed the robot to translate decisions from the game-playing algorithm into physical manipulation targets.',
        ],
      },
      {
        heading: 'Failure detection and recovery',
        paragraphs: [
          'One of the most challenging aspects of the project was making the robot reliable during repeated interactions. A manipulation attempt could fail at multiple stages: the robot might not detect a chip, might fail to grasp it, or might release it outside the intended column.',
          'For chip detection, I used color-based pixel thresholds to improve the reliability of locating game pieces. For grasp verification, I monitored the gripper\'s motor position to identify unsuccessful pickup attempts and trigger a retry.',
          'I also integrated an Intel RealSense D405 depth camera into the placement process to improve alignment before releasing a chip.',
          'Finally, I developed a board-state verification mechanism to confirm whether Spot\'s move was successful and detect when the human opponent had completed their turn.',
        ],
      },
      {
        heading: 'Results',
        paragraphs: [
          'The improvements substantially increased the reliability of the demonstration. The resulting system was presented during Purdue\'s LEGO Robotics Day, where visitors could interact with Spot and play Connect-4 against the robot.',
        ],
      },
      {
        heading: 'What I learned',
        paragraphs: [
          'This project demonstrated the challenges of integrating individually functioning software and hardware components into a reliable robotic system.',
          'Although the perception model, game algorithm, and manipulation routines could operate independently, reliable autonomous gameplay required careful coordination between them.',
          'The experience strengthened my interest in embodied intelligence, particularly how intelligent decision-making systems interact with physical environments where actions are uncertain and failures must be detected and handled.',
        ],
      },
    ],
    highlights: [
      'More than 90% chip detection success across 100+ tests',
      'More than 85% successful chip placement across 100+ tests',
      'Visual confirmation of both human and robot moves',
      'Smooth transitions between human and Spot turns, with automatic detection of turn completion for both players',
    ],
  },
  {
    slug: 'spacecraft-coordination',
    visible: true,
    featured: true,
    detailPage: false,
    title: 'Spacecraft Autonomy and Multi-Agent Coordination',
    organization: 'Purdue University · Supervisor: Prof. Kenshiro Oguri',
    dates: 'Aug - Nov 2025',
    summary:
      'Developed a MATLAB simulation framework to study spacecraft formation flying in low Earth orbit using the Clohessy-Wiltshire relative-motion equations. Investigated the effects of J2 gravitational perturbations on multi-spacecraft formations and explored PID-based control for maintaining formation stability.',
    thumbnail: {
    src: '/media/spacecraft/space_thumbnail.jpg',
    alt: 'Spacecraft Autonomy and Multi-Agent Coordination',
    },
  },
];

export type ProjectItem = {
  slug: string;
  visible: boolean;
  featured: boolean;
  detailPage: boolean;
  title: string;
  dates: string;
  context: string;
  summary: string;
  tools: string[];
  thumbnail?: MediaImage;
  images?: MediaImage[];
  links?: WorkLink[];
  videoFile?: string;
  videoEmbedUrl?: string;
  details?: Array<string | WorkDetailSection>;
  highlights?: string[];
};

export const projects: ProjectItem[] = [
  {
    slug: 'opinion-dynamics',
    visible: true,
    featured: true,
    detailPage: true,
    title: 'Impact of Stubborn Truth Agents on Convergence in Opinion Dynamics under Random Edge Failures',
    dates: 'Spring 2026',
    context: 'AAE 59000 · Multi-Agent Autonomy & Control',
    summary:
      'Investigated how stubborn truth agents influence consensus in distributed multi-agent networks under unreliable communication. Using DeGroot-style opinion dynamics and simulations developed in Python, I examined how the number of stubborn agents, random communication failures, and network connectivity affect convergence behavior.',
    tools: ['Python', 'Multi-Agent Systems', 'Opinion Dynamics', 'Google Colab.'],
    thumbnail: {
      src: '/media/opinion-dynamics/multi-thumbnail.jpg',
      alt: 'Impact of Stubborn Truth Agents on Convergence in Opinion Dynamics under Random Edge Failures',
    },
    images: [
      {
        src: '/media/opinion-dynamics/Visualization_of_Dynamics.png',
        alt: 'After Mathematical Model',
      },
      {
        src: '/media/opinion-dynamics/Experiment_4.png',
        alt: 'Results: Number of Stubborn Agents',
      },
            {
        src: '/media/opinion-dynamics/Experiment_5.png',
        alt: '	Results: Communication Failures',
      },
            {
        src: '/media/opinion-dynamics/Experiment_6.png',
        alt: 'Results: Network Connectivity',
      },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/AngadQ/multi-agent-opinion-dynamics',
      },
    ],
    details: [
      'This project investigates how stubborn truth agents influence consensus in distributed multi-agent networks under unreliable communication. Unlike ordinary agents, whose opinions evolve through interactions with their neighbors, stubborn agents maintain a fixed opinion representing a prescribed truth value. The objective was to understand how these agents affect convergence behavior and how information propagates through networks with imperfect communication.',

      'I implemented a DeGroot-style opinion-dynamics model in Python using NumPy and NetworkX, with simulations developed in Google Colab. Agents were connected through Erdős–Rényi random graphs, and ordinary agents updated their opinions by averaging those of their available neighbors. To investigate communication uncertainty, I introduced random edge failures, allowing communication links to become temporarily unavailable during simulation.',

      'I conducted numerical experiments by varying the number of agents, the proportion of stubborn truth agents, communication-failure probability, and network connectivity. I manually collected convergence measurements from individual simulation runs and analyzed the results using Python and Matplotlib. The experiments examined how these parameters influenced the time required for the network to reach numerical convergence.',

      'The results showed that introducing stubborn truth agents guided the investigated networks toward the prescribed truth value, while increasing their number generally accelerated convergence. Higher communication-failure probabilities tended to delay convergence, whereas greater network connectivity generally improved convergence speed. These observations highlighted how collective behavior in distributed systems can be influenced by relatively simple local interaction rules, persistent information sources, and network structure.',
    ],  
  },
  {
    slug: 'indoor-positioning',
    visible: true,
    featured: true,
    detailPage: false,
    title: 'Low-Cost Indoor Positioning Using Combined Inertial Navigation and Wireless Positioning',
    dates: 'Spring 2026',
    context: 'ECE 56800 · Embedded Systems',
    summary:
      'Developed the Ultra-Wideband (UWB) subsystem for a low-cost indoor positioning system combining wireless ranging with inertial navigation. Investigated multipath interference and wall reflections through experimental testing, including anechoic chamber measurements, and improved ranging stability through filtering and sensor-placement optimization. The team developed a prototype with a bill of materials under $100.',
    tools: ['C++', 'UWB', 'IMU', 'Embedded systems'],
    thumbnail: {
      src: '/media/indoor/indoor_thumbnail.jpg',
      alt: 'Low-Cost Indoor Positioning Prototype',
      caption: 'Low-Cost Indoor Positioning Prototype',
    },
  },
  {
    slug: 'ded-acoustic-monitoring',
    visible: true,
    featured: true,
    detailPage: false,
    title: 'DED Machine Monitoring Using Acoustic Machine Learning',
    dates: 'Spring 2026',
    context: 'ME 59700 · Industrial IoT for Smart Manufacturing',
    summary:
      'Led a three-member team investigating abnormal acoustic signatures from a FormAlloy L2 directed-energy-deposition (DED) machine. Developed a Random Forest model to identify machine-component operating states from acoustic sensor data. Through isolated component testing, we traced a significant acoustic anomaly to the machine\'s moving stage, supporting further mechanical inspection.',
    tools: ['Python', 'Random Forest', 'Acoustic sensing'],
    thumbnail: {
      src: '/media/ded/ded_thumbnail.jpg',
      alt: 'DED Acoustic Monitoring Thumbnail',
      caption: 'DED Machine Monitoring Using Acoustic Machine Learning',
    },
  },
  {
    slug: 'modified-nafnet',
    visible: true,
    featured: true,
    detailPage: true,
    title: 'ModifiedNAFNet: Lightweight Image Restoration',
    dates: 'Spring 2025',
    context: 'ECE 57000 · Artificial Intelligence',
    summary:
      'ModifiedNAFNet is a lightweight image-denoising model developed as an individual graduate project for ECE 57000: Artificial Intelligence at Purdue University. Inspired by the original NAFNet architecture, I explored reducing model complexity to make training more accessible with limited computing resources. The project involved implementing and training the modified network, evaluating its performance on the SIDD dataset, and investigating the trade-offs between model efficiency and image-restoration quality.',
    tools: ['Python', 'PyTorch', 'Computer vision'],
    thumbnail:
    {
      src: '/media/modified-nafnet/modif_thumbnail.jpg',
      alt: 'modified nafnet Thumbnail',
      caption: 'Modified NAFNet model architecture',
    },
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/AngadQ/ECE57000-NAFNet-Denoising-Project',
      },
    ],
    details: [
      'For my individual graduate course project in ECE 57000: Artificial Intelligence at Purdue University (Spring 2025, Prof. Murat Kocaoglu), I explored a lightweight modification of NAFNet, a deep-learning architecture for image restoration introduced by Chen et al. in Simple Baselines for Image Restoration (2022). The goal was to reduce NAFNet\'s computational complexity so that image denoising experiments could run on accessible resources like Google Colab.',
      
      'After studying the original paper and implementation, I built a simplified version in PyTorch with reduced network width, fewer stages, and fewer processing blocks. I trained it on the Smartphone Image Denoising Dataset (SIDD) and developed an inference pipeline to evaluate checkpoints against reference images. During the original course experiments, the model reached a reported 33.66 dB PSNR and 0.9400 SSIM on SIDD validation after about two hours of training on a Colab T4 GPU. Later testing, however, revealed inconsistent visual improvements and occasional color distortion. This showed both the trade-off between efficiency and restoration quality and the importance of judging models beyond numerical metrics.',
      
      'As my first AI project, it taught me how to implement networks from research papers, train and evaluate deep-learning models, and validate inference pipelines. Future work includes tracing the source of the color distortion, improving preprocessing consistency, and comparing against simpler denoising baselines.',
      {
        heading: 'References',
        paragraphs: [
          'Chen et al., Simple Baselines for Image Restoration (2022).',
          'Paper: https://arxiv.org/abs/2204.04676',
        ],
      },
    ],
    highlights: [
      '33.66 dB PSNR and 0.9400 SSIM on SIDD',
      'Approximately two hours of training on Colab T4 GPU',
      'Designed for accessible experiments with limited compute',
    ],
  },
  {
    slug: 'gladiator-e-cove',
    visible: true,
    featured: true,
    detailPage: true,
    title: 'Gladiator E-Cove: Battle for Logistics',
    dates: 'Spring 2025',
    context: 'ME 58800 · Mechatronics',
    summary:
      'Designed and developed a dual-flywheel projectile launcher and IR sensing system for an autonomous two-robot logistics challenge. The system integrated mechanical design, embedded control, and robot communication to identify targets and deliver packages, achieving approximately 85% delivery accuracy. Our team won the final competition with the highest score.',
    tools: ['ESP32', 'C', 'CAD', 'Mechatronics'],
    thumbnail: {
      src: '/media/gladiator/glad_thumbnail.jpg',
      alt: 'Gladiator E-Cove Thumbnail',
      caption: 'Dual-flywheel launcher and IR sensing system',
    },
    details: [
      'Gladiator E-Cove was a competitive mechatronics project in which teams designed autonomous robots to identify customers requesting packages and deliver them across a playing field. Our team developed a two-robot system consisting of a stationary turret equipped with a dual-flywheel launcher and a mobile robot responsible for identifying active customers using IR sensing.',
      
      'The robots communicated through ESP32 controllers, enabling the turret to deliver packages to selected targets. Our approach combined mechanical design, electronic sensing, and embedded control to complete the logistics challenge.',
      'To overcome motor stall at low speed, the software first started each motor above its minimum start speed and then reduced it to the calibrated speed for the selected target.',
      
      {
        heading: 'My Contributions',
        paragraphs: [
          'Flywheel Design: Designed and fabricated the dual-flywheel launcher using projectile-motion and energy calculations. Calibrated motor speeds for different target distances.',
          'IR Sensing: Built, tested, and refined an IR sensing circuit to identify customers accepting deliveries.',
          'Embedded Control: Contributed to finite-state-machine logic and ESP32 communication between the mobile robot and stationary turret.',
          'Troubleshooting: Developed a motor-startup strategy to overcome low-speed stall behavior, improving the launcher\'s reliability.',
        ],
      }
    ],
    highlights: [
      'About 85% delivery accuracy across more than 100 shots',
      'IR sensing range exceeded the minimum course requirement',
      'Highest score in the final competition',
      'Won the Gladiator E-Cove competition',
    ],
  },
  {
    slug: 'restaurant-simulation',
    visible: true,
    featured: true,
    detailPage: false,
    title: 'Robotic Kitchen Robot Application',
    dates: 'Spring 2025',
    context: 'IE 574 · Industrial Robotics & Flexible Assembly',
    summary:
      'Designed and developed a simulated autonomous restaurant in CoppeliaSim, integrating multiple UR5e robotic arms and an autonomous mobile robot for food preparation, transportation, and serving. My contributions focused on designing the restaurant environment, coordinating robot operations, and resolving simulation challenges involving object physics and robot navigation through constrained spaces.',
    tools: ['CoppeliaSim', 'Lua', 'UR5e'],
    thumbnail: {
      src: '/media/restaurant/restaurant_thumbnail.jpg',
      alt: 'Robotic Kitchen Robot Application Thumbnail',
      caption: 'Automated restaurant with UR5e robot arms and a mobile robot',
    },
    videoFile: '/media/restaurant/video_light.mp4'
  },
];

export const activities = [
  {
    title: 'Platoon Commander',
    organization: 'Amity Greenhorns military camp',
    dates: 'Summer 2019',
    summary:
      'Selected to lead a platoon during undergraduate military training. Our platoon won the final-day parade competition.',
    images: [] as MediaImage[],
  },
  {
    title: 'Bhangra',
    organization: 'Personal interest',
    dates: 'Since 2022',
    summary: 'I practice Bhangra, a traditional Punjabi folk dance.',
    images: [] as MediaImage[],
  },
];
