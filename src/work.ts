export const github = "https://github.com/AnasWagih25";
export const linkedin = "https://www.linkedin.com/in/anas-wagih-9423a7232/";
export const email = "anaswagih35@gmail.com";

export const filters = ["All", "Software", "Hardware", "AI / ML"] as const;
export type Filter = (typeof filters)[number];

export const projects = [
  {
    name: "BitBlock",
    glyph: "blocks",
    id: "bitblock",
    views: [
      ["Editor", "ide.png", "BitBlock’s visual programming editor"],
      ["AI lab", "lab.png", "BitBlock’s TinyML workspace"],
      ["Flash", "flash.png", "BitBlock’s USB flashing wizard"],
    ],
    detail:
      "The cloud compiler supports ten ESP32 and Arduino boards. For TinyML projects, BitBlock collects sensor data, trains a model and checks whether it fits in the board’s RAM and flash.",
    subjects: ["Software", "AI / ML"],
    description:
      "I built a browser editor that turns blocks into C++ and flashes the program over USB.",
    tools: ["TypeScript", "React", "Web Serial"],
    repo: "BitBlock",
  },
  {
    name: "8bitlab",
    glyph: "chip",
    id: "8bitlab",
    views: [
      ["ESP32-S3", "board.png", "Bare ESP32-S3 development board"],
      ["Relay", "relay.png", "Four-channel ESP32 relay board layout"],
      [
        "Soil sensor",
        "soil.png",
        "Zigbee soil moisture probe with depth markings",
      ],
    ],
    detail:
      "I publish the schematics, layouts and Gerber files so anyone can change a circuit or send a board for fabrication.",
    subjects: ["Hardware"],
    description:
      "I started 8bitlab to share my PCB designs. I’ve laid out over ten boards in KiCad, including a four-channel relay controller and a Zigbee soil sensor.",
    tools: ["KiCad", "ESP32", "STM32"],
    repo: "PCBs_Portfolio",
  },
  {
    name: "Low-light vision",
    glyph: "sun",
    id: "low-light",
    views: [],
    detail:
      "Averaging predictions for a photo and its mirror image improved structural similarity on 98 of 100 LOLv2 Real images. The mean gain was just 0.003 SSIM, and median CPU time rose from 248 to 499 ms on an M1 Pro.",
    subjects: ["AI / ML", "Software"],
    description:
      "How much detail can you recover from one dark photo? We tested LYT-Net on two low-light datasets.",
    tools: ["Python", "TensorFlow", "LOLv2"],
    repo: "lyt-net-lolv1",
  },
  {
    name: "Gesture ring",
    glyph: "pointer",
    id: "gesture-ring",
    views: [
      ["Enclosure", "ring.jpg", "CAD model of the two-finger ring"],
      ["Wiring", "ring-diagram.png", "Pico W and motion sensor wiring"],
    ],
    detail:
      "A Pico W reads the accelerometer and gyroscope over I²C. I mapped the tilt angles to cursor movement and printed a flexible TPU enclosure with space for the battery.",
    subjects: ["Hardware"],
    description:
      "I built a mouse that fits over two fingers. Tilting my hand moves the cursor, and a switch handles left clicks.",
    tools: ["Pico W", "MPU6050", "Python"],
    repo: "Gesture-Enabled_Control_Ring",
  },
  {
    name: "Face recognition lock",
    glyph: "face",
    id: "face-lock",
    views: [
      [
        "Enclosure",
        "lock.jpg",
        "CAD model of the face recognition lock enclosure",
      ],
      [
        "Wiring",
        "lock-diagram.png",
        "Wiring for the camera, keypad and Pico W controller",
      ],
    ],
    detail:
      "To reduce heat and save power, I put the camera to sleep between visits. A motion sensor wakes it when someone approaches. The camera sends the result to the Pico W over UART.",
    subjects: ["Hardware", "AI / ML"],
    description:
      "An ESP32-CAM checks faces locally. A Pico W controls the lock and handles keypad entry for visitors.",
    tools: ["ESP32-CAM", "Pico W", "C"],
    repo: "Security_System_w_On-Edge_Facial_Recogniton",
  },
  {
    name: "Live GPS map",
    glyph: "pin",
    id: "gps-map",
    views: [
      [
        "Wiring",
        "tracker.png",
        "ESP32 connected to a NEO-6M receiver and an LCD",
      ],
      ["Enclosure", "map.png", "CAD model of the GPS tracker case"],
    ],
    detail:
      "A u-blox NEO-6M feeds coordinates to the ESP32. Once the LCD shows a GPS fix, you can open the board’s IP address on the same network and follow the tracker in Leaflet.",
    subjects: ["Software", "Hardware"],
    description:
      "The ESP32 serves a live map over Wi-Fi. The marker moves every three seconds as the GPS receiver reports its position.",
    tools: ["C++", "Leaflet", "ESP32"],
    repo: "ESP32_GPS_Live_Tracker_w_Web-Map",
  },
] as const;

export const certificates = [
  [
    "Machine Learning",
    "DeepLearning.AI",
    "https://coursera.org/share/5142a9edb67ef1fdd43f9012443603c9",
  ],
  [
    "Advanced Embedded Systems",
    "Arm Education",
    "https://credentials.edx.org/credentials/d6f113333f9442a48f7860206b88cac4/",
  ],
  [
    "Arm Cortex-M",
    "Arm Education",
    "https://coursera.org/share/d487e16df055fc747abf454e14d7f9f8",
  ],
  [
    "Python",
    "HackerRank",
    "https://www.hackerrank.com/certificates/iframe/c97729ed98bb",
  ],
];
