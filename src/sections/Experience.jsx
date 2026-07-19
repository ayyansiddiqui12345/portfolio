import "../styles/Experience.css";

import { Box, Container, Typography } from "@mui/material";

const experience = [
  {
    role: "Frontend Developer",
    organization: "Personal Projects",
    description:
      "Designing and developing responsive landing pages and modern web applications using React, JavaScript, Material UI, HTML, and CSS. Focused on writing clean, maintainable code while creating engaging user experiences.",
  },
  {
    role: "UI Implementation",
    organization: "Self-Learning & Practice",
    description:
      "Transforming UI/UX designs into responsive, interactive web interfaces while continuously improving skills in component-based architecture, performance optimization, and modern frontend development practices.",
  },
  {
    role: "Open Source & Continuous Learning",
    organization: "Independent Learning",
    description:
      "Actively exploring modern frontend technologies, building personal projects, learning best development practices, and expanding knowledge through hands-on experience.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          className="section-title"
        >
          Experience
        </Typography>

        <Box className="experience-list">
          {experience.map((item, index) => (
            <Box key={index} className="experience-card">
              <Typography variant="h5">
                {item.role}
              </Typography>

              <Typography className="company">
                {item.organization}
              </Typography>

              <Typography className="description">
                {item.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </section>
  );
};

export default Experience;