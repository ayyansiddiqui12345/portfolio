import "../styles/About.css";

import { Box, Button, Container, Grid, Typography } from "@mui/material";

import ProfileImage from "../assets/images/ayyan.jpg";

const About = () => {
  return (
    <section id="about" className="about">
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          align="center"
          className="section-title"
        >
          About Me
        </Typography>

        <Grid
          container
          spacing={6}
          alignItems="center"
        >
          {/* Left Side */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box className="about-image">
              <img
                src={ProfileImage}
                alt="Muhammad Ayyan Hussain Siddiqui"
                className="profile-image"
              />
            </Box>
          </Grid>

          {/* Right Side */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box className="about-content">



              <Typography
                variant="h6"
                className="about-role"
              >
                Frontend Developer
              </Typography>

              <Typography className="about-description">
                I'm a passionate Frontend Developer from Karachi,
                Pakistan, focused on creating responsive, modern,
                and user-friendly web applications using React,
                Material UI, JavaScript, HTML, and CSS.

                <br />
                <br />

                I enjoy transforming ideas into beautiful digital
                experiences while continuously learning new
                technologies and improving my development skills.
              </Typography>

              <Box className="about-info">

                <Box>
                  <strong>Name:</strong>
                  <Typography>
                    Muhammad Ayyan Hussain Siddiqui
                  </Typography>
                </Box>

                <Box>
                  <strong>Email:</strong>
                  <Typography>
                    ayyansiddiqui112007@gmail.com <br />
                    ayyan112007@gmail.com
                  </Typography>
                </Box>

                <Box>
                  <strong>Location:</strong>
                  <Typography>
                    Karachi, Pakistan
                  </Typography>
                </Box>

              </Box>
              <Button
                variant="contained"
                size="large"
                href="/ayyan_siddiqui.png"
                download="Muhammad_Ayyan_Hussain_Siddiqui_CV.png"
              >
                Download CV
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default About;