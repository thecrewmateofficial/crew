/**
 * Open roles. Copied from the studio's live jobs database (the openings the
 * old careers page listed), so the page and the application form work even
 * before the Cloudflare database is set up. Once it is, /api/jobs replaces
 * this list at runtime and db/seed-jobs.sql loads these same rows.
 *
 * Wording is the studio's own; only the casing of titles was tidied.
 */
export const jobs = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    team: "Technology",
    location: "Chennai, Trichy",
    type: "Full Time",
    experience: "0 to 2 years",
    degree: "Any degree",
    openings: 3,
    hours: "10:30 AM to 6:30 PM",
    days: "5 Days",
    tagline: "Join our team as a Frontend Developer and create stunning user interfaces!",
    duties: [
      "Develop and maintain responsive web applications using React.",
      "Collaborate with designers and backend developers to integrate UI/UX designs.",
      "Optimize components for maximum performance across different devices.",
      "Write clean and maintainable code using best practices in JavaScript and React.",
      "Ensure all projects are completed on time and meet quality standards."
    ],
    skills: [
      "React",
      "JavaScript",
      "HTML5/CSS3",
      "RESTful APIs",
      "Git"
    ],
    benefits: [
      "Flexible working hours",
      "Supportive and collaborative team environment",
      "Opportunities for continuous learning"
    ]
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    team: "Technology",
    location: "Chennai, Trichy",
    type: "Full Time",
    experience: "0 to 2 years",
    degree: "Any degree",
    openings: 3,
    hours: "10:30 AM to 6:30 PM",
    days: "5 Days",
    tagline: "Join our team as a Backend Developer and build scalable server-side applications!",
    duties: [
      "Develop and maintain server-side logic using Node.js.",
      "Collaborate with frontend developers to integrate backend functionality.",
      "Ensure high performance and responsiveness to requests from the frontend.",
      "Design and optimize database queries and schema.",
      "Write clean, scalable code using best practices in JavaScript."
    ],
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "SQL/NoSQL databases",
      "Git"
    ],
    benefits: [
      "Flexible working hours",
      "Collaborative work environment",
      "Opportunities for professional growth"
    ]
  },
  {
    slug: "graphic-design-intern",
    title: "Graphic Design Intern",
    team: "Growth",
    location: "Chennai, Trichy",
    type: "Full Time",
    experience: "0 to 1 years",
    degree: "Any degree",
    openings: 3,
    hours: "10:30 AM to 6:30 PM",
    days: "5 Days",
    tagline: "Join our team as a Graphic Designer and bring creativity to life through engaging visuals!",
    duties: [
      "Create visually appealing designs for digital and print media.",
      "Collaborate with the marketing and content teams to produce engaging visuals.",
      "Design layouts, graphics, and other marketing materials using design software.",
      "Ensure brand consistency in all visual outputs.",
      "Stay up-to-date with industry trends and software updates to improve design skills."
    ],
    skills: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "CorelDRAW",
      "UI/UX Design",
      "Canva",
      "Creativity and Attention to Detail"
    ],
    benefits: [
      "Flexible working hours",
      "Supportive and creative work environment",
      "Opportunities for professional growth and learning"
    ]
  },
  {
    slug: "sales-representative-intern",
    title: "Sales Representative Intern",
    team: "Growth",
    location: "Chennai, Trichy",
    type: "Full Time",
    experience: "0 to 1 years",
    degree: "Any degree or related field",
    openings: 3,
    hours: "10:30 AM to 6:30 PM",
    days: "5 Days",
    tagline: "Kickstart your career with us as a Sales Intern!",
    duties: [
      "Assist the sales team in generating leads and following up on prospects.",
      "Conduct market research to identify potential customers.",
      "Support the team in preparing sales presentations and reports.",
      "Learn and understand the sales process and best practices.",
      "Participate in team meetings and contribute ideas for improving sales strategies."
    ],
    skills: [
      "Communication Skills",
      "Teamwork",
      "Time Management",
      "Basic Understanding of Sales",
      "Eagerness to Learn"
    ],
    benefits: [
      "Hands-on experience in sales",
      "Mentorship from experienced professionals",
      "Opportunities for full-time positions after internship"
    ]
  },
  {
    slug: "content-writer-intern",
    title: "Content Writer Intern",
    team: "Growth",
    location: "Chennai, Trichy",
    type: "Full Time",
    experience: "0 to 1 years",
    degree: "Any degree",
    openings: 2,
    hours: "10:30 AM to 6:30 PM",
    days: "5 Days",
    tagline: "Join our team as a Content Creator and share your creativity with the world!",
    duties: [
      "Produce engaging content for blogs, social media, and websites.",
      "Research industry-related topics to create informative articles.",
      "Collaborate with the marketing team to align content with brand goals.",
      "Edit and proofread content to ensure high quality and accuracy.",
      "Stay updated on industry trends to create timely and relevant content."
    ],
    skills: [
      "Content Writing",
      "SEO Knowledge",
      "Social Media Management",
      "Creativity and Originality",
      "Research Skills"
    ],
    benefits: [
      "Flexible working hours",
      "Dynamic and supportive work environment",
      "Opportunities for growth and skill enhancement"
    ]
  }
];

export const jobBySlug = (slug) => jobs.find((j) => j.slug === slug);
