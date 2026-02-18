import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Stack,
} from "@mui/material";
import { motion } from "motion/react";
import {
  ArrowForward,
  History,
  Verified,
  Description,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  founderimage,
  bannerimage,
  foundation,
} from "../components/images/images";

const FadeIn = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

const Home = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "auto", md: "100vh" },
          minHeight: 600,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          color: "white",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1,
          }}
        >
          <ImageWithFallback
            src={bannerimage}
            alt="MG Furniture Workshop"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.5)",
            }}
          />
        </Box>

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <FadeIn>
                <Typography
                  variant="overline"
                  sx={{
                    letterSpacing: 3,
                    fontWeight: 700,
                    color: "background.paper",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    padding: "8px 16px",
                    borderRadius: "8px",
                  }}
                >
                  ESTABLISHED 1991
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    mt: 2,
                    mb: 3,
                    fontSize: { xs: "36px", md: "56px" },
                    color: "white",
                  }}
                >
                  Documenting 35 Years of <br />
                  <Box component="span">Craftsmanship & Integrity.</Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 4,
                    fontSize: "18px",
                    opacity: 0.9,
                    maxWidth: 600,
                    color: "white",
                  }}
                >
                  Ch’ng Chronicles is the official transparency platform for MG
                  Furniture. An institutional record of our founder’s journey,
                  our craftsmanship, and our commitment to the truth.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button
                    variant="contained"
                    size="large"
                    component={RouterLink}
                    to="/chronology"
                    sx={{
                      color: "primary.main",
                      backgroundColor: "background.paper",
                    }}
                  >
                    View Chronology
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    size="large"
                    component={RouterLink}
                    to="/fact-check"
                    sx={{ borderColor: "rgba(255,255,255,0.3)" }}
                  >
                    Fact-Check Vault
                  </Button>
                </Stack>
              </FadeIn>
            </Grid>
            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{ display: { xs: "none", md: "block" } }}
            >
              <FadeIn delay={0.2}>
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                    border: "8px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <ImageWithFallback
                    src={founderimage}
                    alt="Founder Mr. Ch'ng"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      background:
                        "linear-gradient(to top, rgba(15,23,42,0.9), transparent)",
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Mr. Ch'ng
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Founder & Master Craftsman
                    </Typography>
                  </Box>
                </Box>
              </FadeIn>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Legacy Section */}
      <Box sx={{ py: 12, bgcolor: "background.default" }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <FadeIn>
                <Box sx={{ borderRadius: 4, overflow: "hidden", boxShadow: 4 }}>
                  <ImageWithFallback
                    src={foundation}
                    alt="Craftsmanship"
                    style={{ width: "100%", height: 400, objectFit: "cover" }}
                  />
                </Box>
              </FadeIn>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FadeIn delay={0.2}>
                <Typography variant="h2" gutterBottom>
                  The Foundation of MG Furniture
                </Typography>
                <Typography variant="body1" paragraph color="text.secondary">
                  Our legacy isn't built on slogans, but on the precision of a
                  craftsman's hand. For 35 years, we have manufactured baby
                  furniture that defines safety and durability.
                </Typography>
                <Typography variant="body1" paragraph color="text.secondary">
                  Every crib, every dresser, and every piece of wood tells a
                  story of sweat equity and unwavering commitment to
                  international standards.
                </Typography>
                <Button
                  variant="text"
                  color="primary"
                  endIcon={<ArrowForward />}
                  component={RouterLink}
                  to="/legacy"
                  sx={{ mt: 2, fontWeight: 700 }}
                >
                  Explore Our Legacy
                </Button>
              </FadeIn>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Areas */}
      <Box sx={{ py: 12, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography variant="h2" gutterBottom>
              Institutional Transparency
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 700, mx: "auto" }}
            >
              We provide access to original documentation, verified responses to
              media claims, and a complete historical timeline of MG Furniture's
              operations.
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {[
              {
                title: "Timeline of Events",
                icon: <History fontSize="large" />,
                text: "A comprehensive chronology of our growth and key corporate milestones.",
                path: "/chronology",
              },
              {
                title: "The Fact-Check Vault",
                icon: <Verified fontSize="large" />,
                text: "Documented responses to media narratives and public inquiries.",
                path: "/fact-check",
              },
              {
                title: "Archive Library",
                icon: <Description fontSize="large" />,
                text: "Archive access official certifications, audit reports, and corporate letters.",
                path: "/documents",
              },
            ].map((item, idx) => (
              <Grid size={{ xs: 12, md: 4 }} key={idx}>
                <FadeIn delay={idx * 0.1}>
                  <Paper
                    component={RouterLink}
                    to={item.path}
                    sx={{
                      p: 4,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      transition: "transform 0.3s ease",
                      boxShadow: 0,
                      border: "1px solid #FFF",
                      borderRadius: 2,
                      "&:hover": {
                        transform: "translateY(-8px)",
                        border: "1px solid #e0e0e0",
                      },
                    }}
                  >
                    <Box sx={{ mb: 3, color: "warning.main" }}>{item.icon}</Box>
                    <Typography variant="h3" sx={{ mb: 2, fontSize: "24px" }}>
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 3, flexGrow: 1 }}
                    >
                      {item.text}
                    </Typography>
                    <Button variant="outlined">Learn More</Button>
                  </Paper>
                </FadeIn>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box
        sx={{
          py: 12,
          bgcolor: "primary.main",
          color: "white",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <FadeIn>
            <Typography variant="h2" sx={{ mb: 3, color: "white" }}>
              Evidence-Based Governance
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: "white" }}>
              MG Furniture maintains a rigorous documentation standard. For
              press inquiries or requests for specific documentation, please
              visit our Media Centre.
            </Typography>
            <Button
              variant="contained"
              color="warning"
              size="large"
              component={RouterLink}
              to="/media"
              sx={{
                color: "primary.main",
                backgroundColor: "background.paper",
              }}
            >
              Access Media Centre
            </Button>
          </FadeIn>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
