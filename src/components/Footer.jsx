import "../styles/Footer.css";

import { Container, Typography, Box } from "@mui/material";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <Container maxWidth="lg">
        <Box className="footer-content">
          <Typography
            variant="h4"
            className="footer-name"
          >
            Muhammad Ayyan Hussain Siddiqui
          </Typography>

          <Typography className="footer-role">
            Frontend Developer
          </Typography>

          <Typography className="footer-description">
            Passionate about designing modern, responsive, and
            user-friendly web applications with React and Material UI.
          </Typography>

          <Box className="footer-contact">
            <a href="mailto:ayyanbhai476@gmail.com">
              <FaEnvelope />
              <span>ayyanbhai476@gmail.com</span>
            </a>
          </Box>

          <Box className="footer-socials">
            <a
              href="https://github.com/ayyansiddiqui12345"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </Box>

          <button
            className="scroll-top-btn"
            onClick={scrollToTop}
          >
            <FaArrowUp />
          </button>

          <Typography className="footer-copy">
            © {new Date().getFullYear()} Muhammad Ayyan Hussain
            Siddiqui. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </footer>
  );
};

export default Footer;