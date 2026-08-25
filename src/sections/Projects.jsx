import "../styles/Projects.css";

import {
  Box,
  Button,
  Chip,
  Container,
  Typography,
} from "@mui/material";

import { FiExternalLink } from "react-icons/fi";

import AnsariSports from "../assets/images/ansari-sports.png";
import JummaNihari from "../assets/images/jumma-nihari.png";
import Lockable from "../assets/images/lockable.png";

const projects = [
  {
    title: "Ansari Sports Shop",
    image: AnsariSports,

    description:
      "A premium business website for a sports shop, showcasing sports equipment, product categories, store information, and direct WhatsApp ordering.",

    tech: ["React", "Vite", "CSS"],

    live: "https://ansari-sports.vercel.app/",
  },

  {
    title: "Jumma Gujjar Nihari & Pakwan",
    image: JummaNihari,

    description:
      "A modern restaurant website designed to showcase the menu, restaurant identity, location, and provide customers with a simple ordering experience.",

    tech: ["React", "MUI", "Responsive UI"],

    live: "https://jumma-nihari.vercel.app/",
  },

  {
    title: "Lockable Snaps Landing Page",
    image: Lockable,

    description:
      "A modern and responsive landing page designed for online graphics dealings with a clean interface and engaging user experience.",

    tech: ["React", "JavaScript"],

    live: "https://lockable-snaps-web-2kg3.vercel.app/signup",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">

      <Container maxWidth="lg">

        {/* SECTION HEADER */}

        <Box className="projects-header">

          <Typography
            variant="h3"
            className="section-title"
          >
            Featured Projects
          </Typography>

          <Typography className="projects-subtitle">
            A selection of websites and digital experiences
            I've designed and developed.
          </Typography>

        </Box>


        {/* PROJECTS */}

        <Box className="projects-grid">

          {projects.map((project, index) => (

            <Box
              className="project-card"
              key={project.title}
            >

              {/* PROJECT IMAGE */}

              <Box className="project-image-wrapper">

                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <Box className="project-number">
                  0{index + 1}
                </Box>

              </Box>


              {/* PROJECT CONTENT */}

              <Box className="project-content">

                <Typography
                  variant="h5"
                  className="project-title"
                >
                  {project.title}
                </Typography>


                <Typography
                  className="project-description"
                >
                  {project.description}
                </Typography>


                {/* TECHNOLOGIES */}

                <Box className="tech-stack">

                  {project.tech.map((tech) => (

                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      className="tech-chip"
                    />

                  ))}

                </Box>


                {/* BUTTON */}

                <Box className="project-buttons">

                  {project.live !== "#" ? (

                    <Button
                      variant="contained"
                      startIcon={<FiExternalLink />}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-button"
                      fullWidth
                    >
                      View Live Project
                    </Button>

                  ) : (

                    <Button
                      variant="contained"
                      startIcon={<FiExternalLink />}
                      className="live-button"
                      fullWidth
                      disabled
                    >
                      Coming Soon
                    </Button>

                  )}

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