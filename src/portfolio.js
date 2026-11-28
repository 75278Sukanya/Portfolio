/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  displayGreeting: true,
  username: "Sukanya Pawal",
  title: "Hi all, I'm Sukanya",
  subTitle: emoji(
    "I’m a software developer who loves turning ideas into useful, interactive experiences. From building web apps and games with JavaScript / Reactjs / Nodejs / React Native to solving tricky technical problems, I enjoy learning, experimenting, and making things work better."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1JN63MYgdnoXQYcy4F3QFiUAR0fpeZzf2/view?usp=drive_link",
  
};


// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/75278Sukanya",
  linkedin: "https://www.linkedin.com/in/sukanya-pawal-41513a170/",
  gmail: "sukanya27103012@gmail.com",
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Fullstack software engineer",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ Digital Ocean"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon

   */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "dart",
      fontAwesomeClassname: "devicon-dart-plain"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "flutter",
      fontAwesomeClassname: "devicon-flutter-plain"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "dsa",
      fontAwesomeClassname: "fas fa-project-diagram"
    },
    {
      skillName: ".net",
      fontAwesomeClassname: "devicon-dot-net-plain"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "mongoDB",
      fontAwesomeClassname: "devicon-mongodb-plain"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "c++",
      fontAwesomeClassname: "devicon-cplusplus-plain"
    },
    {
      skillName: "oops",
      fontAwesomeClassname: "fas fa-cubes"
    },
    {
      skillName: "c#",
      fontAwesomeClassname: "devicon-csharp-plain"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "GH Raisoni college of engineering and management pune",
      logo: require("./assets/images/college_logo.png"),
      subHeader: "Master of Science in Computer Science",
      duration: "June 2018 - June 2022",
      descBullets: [
        "Participated in the event organisation",
        "Vice secretary of social club",
        " Cgpa: 8.7"
      ],
     
    }
    
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Technical support engineer",
      company: "Systools Software Pvt Ltd",
      companylogo: require("./assets/images/company_logo.png"),
      date: "June 2023 – June 2024",
      desc: "Work:",
      descBullets: [
        "Analyzed application failures and migration issues across enterprise software environments to identify root causes",
        "Troubleshot complex Google Workspace-to-Microsoft 365 migrations involving authentication, API permissions,etc",
        "Investigated Outlook migration failures involving custom folders and helped identify restrictive folder-selection behavior",
        " Partnered with development teams to reproduce defects, communicate findings, and verify fixes for production issues.",
        "Validated migration outcomes and application behavior through functional testing and systematic issue reproduction.",
        " Documented troubleshooting steps, issue findings, and resolution outcomes to support consistent technical follow-up"
      ]
    }
   
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "built by me",
  projects: [
    {
      image: require("./assets/images/bloome.png"),
      projectName: "PCOS Management",
      projectDesc: "To help women manage their pcos",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://pcosmanagement.netlify.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/dodge.png"),
      projectName: "Dodge Game",
      projectDesc: "A fun game where player has to dodge the falling obstacles",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://dodge-gamee.netlify.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      image: require("./assets/images/certificate.png"),
      title: "Open AI Codex hackathon",
      subtitle:
        "Ranked in the Top 1% among 2,989 participants in the OpenAI × NamasteDev Codex Hackathon",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1_KfZaWEaRmrQ8DiptbQdiebqdXjYBq8s/view?usp=sharing"
        }
      ]
    },
  
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-8983093989",
  email_address: "sukanya27103012@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
