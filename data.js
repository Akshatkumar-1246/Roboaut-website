/*
  ROBOAUT WEBSITE CONTENT
  Edit this file whenever you want to add/remove a post, person, event or sponsor.

  IMAGE RULE:
  Put all photos/logos directly inside the matching resources folder.
  Save images as JPG and write ONLY the filename (without .jpg) below.
  Example: image: "akshat2025ugme087" loads resources/pors/akshat2025ugme087.jpg
*/
const ROBOAUT_DATA = {
  // Add the launch video file path here (recommended: resources/roboaut-launch.mp4).
  // Keep empty until you place the actual video file in the project.
  videoUrl: "",

  // Faculty profile shown on the Home page.
  faculty: {
    name: "Dr. Vijay Kumar Dalla",
    role: "Founder & Faculty In-Charge, RoboAut Club",
    department: "Assistant Professor, Department of Mechanical Engineering, NIT Jamshedpur",
    image: "faculty",
    profileUrl: "https://vijaydalla.me/",
    message: "The RoboAut Club was founded by Dr. Vijay Kumar Dalla, Assistant Professor, Mechanical Engg. Dept. with the mission to ignite creativity, innovation, and excellence in the fields of Robotics and Automation. Officially established on 1st May 2024, the club serves as a dynamic platform for students to explore cutting-edge technologies, transform ideas into reality, and contribute to the future of intelligent machines.",
    vision: "With a strong community of passionate learners, innovators, and creators, RoboAut Club is dedicated to fostering interdisciplinary collaboration, hands-on learning, and impactful projects that bridge academics with real-world applications."
  },

  // Sponsorship package details shown on the Sponsors page.
  // Edit prices and benefits here whenever a package changes.
  sponsorshipPackages: [
    {
      name: "Platinum",
      price: "₹1,00,000",
      tier: "platinum",
      benefits: [
        "All Gold benefits",
        "Title sponsorship rights",
        "Speaking opportunity at events",
        "Immersive brand experiences",
        "Custom promotion options"
      ]
    },
    {
      name: "Gold",
      price: "₹50,000",
      tier: "gold",
      benefits: [
        "All Silver benefits",
        "Premium logo placement",
        "Dedicated social media post",
        "Merchandise collaboration",
        "Brand promotion in newsletters"
      ]
    },
    {
      name: "Silver",
      price: "₹25,000",
      tier: "silver",
      benefits: [
        "Website listing",
        "Event program mention",
        "Social media mentions",
        "Brand visibility at events",
        "Brand promotion in newsletters"
      ]
    }
  ],
  stats: [
    { value: "100+", label: "Active Members" },
    { value: "15+", label: "Projects" },
    { value: "10+", label: "Awards" },
    { value: "15+", label: "Workshops" }
  ],
  whyJoin: [
    { icon: "🚀", title: "Hands-on Experience", description: "Work on real-world projects using Arduino, Raspberry Pi, sensors, computer vision and robotics. Gain practical skills through building." },
    { icon: "🏆", title: "Competition Success", description: "Represent the club at robotics competitions, hackathons and technical festivals. Test your ideas and learn from every challenge." },
    { icon: "🤝", title: "Teamwork", description: "Collaborate with students from different branches and learn how to turn ambitious ideas into working systems." },
    { icon: "📚", title: "Skill Development", description: "Learn electronics, mechanical design, programming, AI and automation through workshops and hands-on sessions." },
    { icon: "💡", title: "Innovation Hub", description: "Explore new ideas, experiment with technology and build projects that solve real-world problems." },
    { icon: "🌍", title: "A Bigger Community", description: "Connect with fellow robotics enthusiasts, mentors, alumni and industry partners." }
  ],

  /* CURRENT OFFICE BEARERS
     Add a new object for a new person/post. Delete an object to remove it from
     the current team. The position name can be anything: President, Vice President,
     Engineering Head, Design Head, etc. Use image filename only (no .jpg).
  */
  currentTeam: [
    { name: "Akshat", position: "President", department: "Mechanical", year: "2024", tenure: "2026–27", image: "akshat2024ugme087", bio: "" },
    { name: "Add Vice President Name", position: "Vice President", department: "", year: "", tenure: "2026–27", image: "vice-president-photo", bio: "" },
    { name: "Add Engineering Head Name", position: "Engineering Head", department: "", year: "", tenure: "2026–27", image: "engineering-head-photo", bio: "" },
    { name: "Add General Secretary Name", position: "General Secretary", department: "", year: "", tenure: "2026–27", image: "general-secretary-photo", bio: "" }
  ],

  /* PERMANENT OFFICE-BEARER HISTORY
     Never remove old entries. Add each new tenure as another object.
     Position names are flexible and can be added/removed as needed.
  */
  teamHistory: [
    { position: "President", name: "Add Previous President Name", tenure: "2024–25", image: "", note: "" },
    { position: "President", name: "Add Previous President Name", tenure: "2025–26", image: "", note: "" },
    { position: "Vice President", name: "Add Previous Vice President Name", tenure: "2025–26", image: "", note: "" }
  ],

  projects: [
    { title: "Add Project Name", category: "Robotics", description: "Add a short description of the project.", image: "", link: "" }
  ],

  /* EVENTS: Add or delete objects. Image goes in resources/events/ */
  events: [
    { title: "Techfest 2025", category: "Competition Participation", date: "2025", description: "RoboAut's participation at IIT Bombay Techfest. Add categories, team details and results here.", image: "techfest2025", link: "" },
    { title: "NIDAR", category: "Robotics Competition", date: "2025", description: "Add RoboAut's participation details, event highlights and results here.", image: "nidar", link: "" }
  ],

  achievements: [
    { title: "Add Achievement", category: "Competition Result", date: "Year", description: "Add the competition, category and result secured by RoboAut.", image: "", link: "" }
  ],
  gallery: [],

  /* SPONSORS: Add/delete objects. Logo goes in resources/sponsors/ */
  sponsors: [
    { name: "Himalaya", logo: "himalya", website: "", category: "Sponsor" },
    { name: "Rosa Tech", logo: "rosatech", website: "", category: "Sponsor" }
  ],

  resources: [
    { title: "Arduino", category: "Hardware", description: "Explore Arduino documentation and learning resources.", link: "https://docs.arduino.cc/" },
    { title: "ROS Documentation", category: "Robotics", description: "Official ROS documentation and tutorials.", link: "https://docs.ros.org/" }
  ]
};
