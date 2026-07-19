import "../styles/Hero.css";

import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";

import HeroImage from "../assets/images/hero.png";

const Hero = () => {
  return (
    <section id="hero" className="hero">

      <Container maxWidth="lg">

        <Box className="hero-container">

          <Box className="hero-left">

            <Typography
              variant="h6"
              color="primary"
            >
              👋 Hello, I'm
            </Typography>

            <Typography
              variant="h2"
              className="hero-title"
            >
              Muhammad Ayyan
              <br />
              Hussain Siddiqui
            </Typography>

            <Typography
              variant="h4"
              className="hero-subtitle"
            >
              Frontend Developer
            </Typography>

            <Typography
              className="hero-description"
            >
              I design and develop modern, responsive
              landing pages using React and a variety
              of UI libraries. My goal is to build
              clean, engaging, and high-performance
              user interfaces that provide a seamless
              user experience.
            </Typography>

            <Box className="hero-buttons">

              <Button variant="contained">
                View My Work
              </Button>

              <Button variant="outlined">
                Contact Me
              </Button>

            </Box>

          </Box>

          <Box className="hero-right">

            <img
              src={HeroImage}
              alt="hero"
              className="hero-image"
            />

          </Box>

        </Box>

      </Container>

    </section>
  );
};

export default Hero;