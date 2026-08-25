import "../styles/Hero.css";

import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="hero" className="hero">

      <Container maxWidth="lg">

        <Box className="hero-container">

          {/* LEFT CONTENT */}
          <Box className="hero-left">

            <Box className="hero-badge">
              <span className="status-dot"></span>
              Available for opportunities
            </Box>

            <Typography
              variant="h6"
              className="hero-greeting"
            >
              Hello, I'm
            </Typography>

            <Typography
              variant="h1"
              className="hero-title"
            >
              Muhammad Ayyan
              <br />
              <span>Hussain Siddiqui</span>
            </Typography>

            <Typography
              variant="h4"
              className="hero-subtitle"
            >
              I build modern digital experiences.
            </Typography>

            <Typography
              className="hero-description"
            >
              I design and develop modern, responsive websites
              using React and modern UI technologies. I focus on
              creating clean interfaces, smooth user experiences,
              and high-quality web solutions.
            </Typography>

            <Box className="hero-buttons">

              <Button
                variant="contained"
                className="hero-primary-btn"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </Button>

              <Button
                variant="outlined"
                className="hero-secondary-btn"
                onClick={() => scrollToSection("contact")}
              >
                Let's Talk
              </Button>

            </Box>

            <Box className="hero-stats">

              <Box className="hero-stat">
                <Typography className="stat-number">
                  3+
                </Typography>

                <Typography className="stat-label">
                  Projects
                </Typography>
              </Box>

              <Box className="stat-divider"></Box>

              <Box className="hero-stat">
                <Typography className="stat-number">
                  React
                </Typography>

                <Typography className="stat-label">
                  Development
                </Typography>
              </Box>

              <Box className="stat-divider"></Box>

              <Box className="hero-stat">
                <Typography className="stat-number">
                  UI/UX
                </Typography>

                <Typography className="stat-label">
                  Focused
                </Typography>
              </Box>

            </Box>

          </Box>


          {/* RIGHT DECORATIVE AREA */}
          <Box className="hero-right">

            <Box className="hero-glow"></Box>

            <Box className="hero-orbit orbit-one"></Box>

            <Box className="hero-orbit orbit-two"></Box>

            <Box className="hero-center-card">

              <Typography className="hero-card-small">
                CURRENTLY BUILDING
              </Typography>

              <Typography className="hero-card-title">
                Digital
                <br />
                Experiences
              </Typography>

              <Box className="hero-card-line"></Box>

              <Typography className="hero-card-tech">
                React • MUI • JavaScript
              </Typography>

            </Box>

          </Box>

        </Box>

      </Container>

    </section>
  );
};

export default Hero;