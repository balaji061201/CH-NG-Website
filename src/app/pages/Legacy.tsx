import { Box, Container, Typography, Grid, Paper } from "@mui/material";
import { motion } from "motion/react";
import {
  HistoryEdu,
  PrecisionManufacturing,
  Groups,
  VerifiedUser,
} from "@mui/icons-material";
import { legacyimg, craftmanship } from "../components/images/images";

export const metricsData = [
  {
    icon: (
      <PrecisionManufacturing sx={{ fontSize: 40, color: "warning.main" }} />
    ),
    title: "Uncompromising Detail",
    description:
      "We utilize high-precision machinery paired with manual finishing. Every joint is inspected for durability and safety, exceeding ASTM international standards.",
  },
  {
    icon: <VerifiedUser sx={{ fontSize: 40, color: "warning.main" }} />,
    title: "Material Integrity",
    description:
      "Our timber is sourced from sustainable forests. We use non-toxic, lead-free finishes, ensuring the safest environment for the most vulnerable users.",
  },
  {
    icon: <Groups sx={{ fontSize: 40, color: "warning.main" }} />,
    title: "Community of Artisans",
    description:
      "Many of our master craftsmen have been with MG Furniture for over two decades, passing down their expertise to a new generation of furniture builders.",
  },
];

const Legacy = () => {
  return (
    <Box sx={{ bgcolor: "background.default" }}>
      {/* Header Section */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 8, md: 12 },
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${legacyimg})`,
            backgroundSize: "cover",
            backgroundPosition: "top",
            filter: "brightness(0.5)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 12 }}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <HistoryEdu
                  sx={{ fontSize: 48, color: "background.paper", mb: 2 }}
                />
                <Typography
                  variant="h2"
                  sx={{
                    mb: 3,
                    color: "background.paper",
                    fontSize: { xs: "2rem", md: "3.5rem" },
                    fontWeight: 800,
                  }}
                >
                  A 35-Year Foundation of Precision
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "18px",
                    lineHeight: "28px",
                    color: "background.paper",
                    opacity: 0.9,
                  }}
                >
                  MG Furniture was founded by Mr. Ch'ng in 1991 with a singular
                  vision: to create baby furniture that would last generations.
                  Our legacy is etched into every piece of wood we shape.
                </Typography>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Philosophy Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={4}>
          {metricsData.map((metrics, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Paper
                sx={{
                  p: 4,
                  height: "100%",
                  textAlign: "center",
                  boxShadow: "none",
                  backgroundColor: "transparent",
                }}
              >
                <Box sx={{ mb: 2 }}>{metrics.icon}</Box>
                <Typography variant="h3" sx={{ mb: 2, fontSize: "24px" }}>
                  {metrics.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrics.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Documentary Style Narrative Section */}
      <Box sx={{ py: 12, bgcolor: "white" }}>
        <Container maxWidth="md">
          <Typography
            variant="overline"
            sx={{ letterSpacing: 2, color: "text.secondary", fontWeight: 700 }}
          >
            THE FOUNDER'S VISION
          </Typography>
          <Typography variant="h2" sx={{ mt: 2, mb: 4 }}>
            "Authenticity is the soul of craftsmanship."
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "18px",
              color: "text.secondary",
              fontStyle: "italic",
            }}
          >
            When Mr. Ch'ng started in 1991, he didn't just want to build a
            business; he wanted to protect the future. In the baby furniture
            industry, there is no room for error. A slip of a chisel or a
            shortcut in wood treatment isn't just a manufacturing defect; it's a
            compromise on a child's safety.
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontSize: "18px", color: "text.secondary" }}
          >
            This documentary-driven approach to transparency isn't just about
            answering questions; it's about showing the world the reality of our
            workshop. We don't use stock models or staged smiles. We show the
            sawdust, the sweat, and the finished, perfect wood.
          </Typography>
          <Box sx={{ mt: 6, borderRadius: 2, overflow: "hidden" }}>
            <img src={craftmanship} alt="" />
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Legacy;
