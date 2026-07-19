import "../styles/Skills.css";

import { Box, Container, Typography } from "@mui/material";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMui,
  SiNextdotjs,
} from "react-icons/si";

const skills = [
  {
    title: "React",
    description: "Frontend Library",
    icon: <FaReact />,
  },
  {
    title: "JavaScript",
    description: "Programming Language",
    icon: <SiJavascript />,
  },
  {
    title: "Material UI",
    description: "UI Component Library",
    icon: <SiMui />,
  },
  {
    title: "Next.js",
    description: "React Framework",
    icon: <SiNextdotjs />,
  },
  {
    title: "HTML5",
    description: "Markup Language",
    icon: <FaHtml5 />,
  },
  {
    title: "CSS3",
    description: "Styling Language",
    icon: <FaCss3Alt />,
  },
  {
    title: "Git",
    description: "Version Control",
    icon: <FaGitAlt />,
  },
  {
    title: "GitHub",
    description: "Code Hosting",
    icon: <FaGithub />,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          className="section-title"
        >
          Skills
        </Typography>

        <Box className="skills-grid">
          {skills.map((skill) => (
            <Box className="skill-card" key={skill.title}>
              <Box className="skill-icon">
                {skill.icon}
              </Box>

              <Typography variant="h5">
                {skill.title}
              </Typography>

              <Typography className="skill-description">
                {skill.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </section>
  );
};

export default Skills;