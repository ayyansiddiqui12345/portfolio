import "../styles/Projects.css";

import {
  Box,
  Button,
  Chip,
  Container,
  Typography,
} from "@mui/material";

import { FiExternalLink } from "react-icons/fi";

import Expense from "../assets/images/admin-dashboard.png";
import Portfolio from "../assets/images/portfolio.png";
import Lockable from "../assets/images/lockable.png";

const projects = [
  {
    title: "Admin Dashboard Template",
    image: Expense,
    description:
      "A responsive Admin dashboard template  built with React.",

    tech: ["React", "Material UI"],

    live: "https://coreui-free-react-admin-template-two.vercel.app/",
  },

  {
    title: "Personal Portfolio",

    image: Portfolio,

    description:
      "A modern developer portfolio showcasing my projects, skills, and experience.",

    tech: ["React", "Material UI"],

    live: "https://usaib.netlify.app/",
  },

  {
    title: "Lockable Snaps Landing Page",

    image: Lockable,

    description:
      "A responsive landing page designed for  online dealings of graphics with a modern and clean user interface.",

    tech: ["React", "JavaScript"],

    live: "https://lockable-snaps-web-2kg3.vercel.app/signup",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          className="section-title"
        >
          Featured Projects
        </Typography>

        <Box className="projects-grid">
          {projects.map((project) => (
            <Box
              className="project-card"
              key={project.title}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <Box className="project-content">
                <Typography variant="h5">
                  {project.title}
                </Typography>

                <Typography className="project-description">
                  {project.description}
                </Typography>

                <Box className="tech-stack">
                  {project.tech.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      color="primary"
                      size="small"
                    />
                  ))}
                </Box>

                <Box className="project-buttons">
                  <Button
                    variant="contained"
                    startIcon={<FiExternalLink />}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                  >
                    Live Demo
                  </Button>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </section>
  );
};

export default Projects;