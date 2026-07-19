import "../styles/Contact.css";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
} from "@mui/material";

import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
    const form = useRef();

    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        setLoading(true);

        emailjs.sendForm(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            form.current,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
            .then(() => {
                toast.success("Message sent successfully!");

                form.current.reset();

                setLoading(false);
            })
            .catch((error) => {
                console.error(error);

                toast.error("Failed to send message!");

                setLoading(false);
            });
    };

    return (
        <section id="contact" className="contact">
            <Container maxWidth="lg">

                <Typography
                    variant="h3"
                    align="center"
                    className="section-title"
                >
                    Get In Touch
                </Typography>

                <Typography
                    align="center"
                    className="contact-subtitle"
                >
                    Have a project in mind or just want to say hello?
                    I'd love to hear from you.
                </Typography>

                <Box className="contact-container">

                    {/* LEFT SIDE */}

                    <Box className="contact-info">

                        <Box className="info-item">
                            <FaEnvelope className="info-icon" />

                            <Box>
                                <Typography variant="h6">
                                    Email
                                </Typography>

                                <Typography>
                                    ayyansiddiqui112007@gmail.com
                                </Typography>
                            </Box>

                        </Box>

                        <Box className="info-item">

                            <FaMapMarkerAlt className="info-icon" />

                            <Box>
                                <Typography variant="h6">
                                    Location
                                </Typography>

                                <Typography>
                                    Karachi, Pakistan
                                </Typography>
                            </Box>

                        </Box>

                        <Box className="social-links">

                            <a
                                href="https://github.com/ayyansiddiqui12345"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/ayyan-siddiqui-956847231/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin />
                            </a>

                        </Box>

                    </Box>

                    {/* RIGHT SIDE */}

                    <Box
                        component="form"
                        ref={form}
                        onSubmit={sendEmail}
                        className="contact-form"
                    >

                        <TextField
                            label="Full Name"
                            name="user_name"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Email Address"
                            name="user_email"
                            type="email"
                            required
                            fullWidth
                        />

                        <TextField
                            label="Message"
                            name="message"
                            multiline
                            rows={6}
                            required
                            fullWidth
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </Button>

                    </Box>

                </Box>

            </Container>
        </section>
    );
};

export default Contact;