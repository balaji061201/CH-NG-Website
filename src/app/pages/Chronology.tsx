import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import DownloadIcon from "@mui/icons-material/Download";
import CircleIcon from "@mui/icons-material/Circle";
import FadeIn from "../components/FadeIn";
import { chronologyData, IMAGES } from "../data/mockData";

const categoryColors: Record<string, string> = {
  founding: "#A16207",
  expansion: "#2563EB",
  certification: "#16A34A",
  governance: "#7C3AED",
  legal: "#DC2626",
  transparency: "#0891B2",
  milestone: "#A16207",
};

export default function Chronology() {
  return (
    <Box>
      {/* Hero */}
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
            backgroundImage: `url(${IMAGES.chroniclesimg})`,
            backgroundSize: "cover",
            backgroundPosition: "top",
            filter: "brightness(0.5)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <FadeIn>
            <Chip
              label="Documented Timeline"
              sx={{
                color: "background.paper",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                mb: 2,
                fontWeight: 600,
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 800,
                color: "#FFF",
                mb: 2,
                lineHeight: 1.2,
              }}
            >
              The Chronology
            </Typography>
            <Typography
              sx={{
                fontSize: "16px",
                color: "background.paper",
                maxWidth: 600,
                lineHeight: 1.8,
              }}
            >
              A complete, verified timeline of MG Furniture's journey — from
              founding in 1991 to the present day. Every entry is supported by
              documentation.
            </Typography>
          </FadeIn>
        </Container>
      </Box>

      {/* Timeline */}
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: "#F8FAFC" }}>
        <Container maxWidth="lg">
          <Box sx={{ position: "relative" }}>
            {/* Center line */}
            <Box
              sx={{
                position: "absolute",
                left: { xs: 20, md: "50%" },
                transform: { md: "translateX(-50%)" },
                top: 0,
                bottom: 0,
                width: 2,
                bgcolor: "#E2E8F0",
                zIndex: 0,
              }}
            />

            {chronologyData.map((item, index) => {
              const isLeft = index % 2 === 0;
              const color = categoryColors[item.category] || "#A16207";

              return (
                <FadeIn key={item.id} delay={index * 80}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: {
                        xs: "flex-start",
                        md: isLeft ? "flex-start" : "flex-end",
                      },
                      position: "relative",
                      mb: 5,
                      pl: { xs: 6, md: 0 },
                    }}
                  >
                    {/* Dot */}
                    <Box
                      sx={{
                        position: "absolute",
                        left: { xs: 12, md: "50%" },
                        transform: { md: "translateX(-50%)" },
                        top: 24,
                        zIndex: 2,
                      }}
                    >
                      <CircleIcon
                        sx={{
                          fontSize: 18,
                          color,
                          filter: `drop-shadow(0 0 6px ${color}40)`,
                        }}
                      />
                    </Box>

                    {/* Card */}
                    <Card
                      sx={{
                        width: { xs: "100%", md: "45%" },
                        p: 0,
                        overflow: "hidden",
                        border: "1px solid #E2E8F0",
                        transition: "all 0.3s",
                        borderRadius: "16px",
                        "&:hover": {
                          boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
                          borderColor: color,
                        },
                      }}
                    >
                      <Box sx={{ position: "relative" }}>
                        <CardMedia
                          component="img"
                          image={item.image}
                          alt={item.title}
                          sx={{ objectFit: "cover", height: "360px" }}
                        />
                        <Box
                          sx={{
                            position: "absolute",
                            top: 12,
                            left: 12,
                            display: "flex",
                            gap: 1,
                          }}
                        >
                          <Chip
                            label={item.date}
                            size="small"
                            sx={{
                              bgcolor: "rgba(0,0,0,0.7)",
                              color: "#FFF",
                              fontWeight: 700,
                              fontSize: "0.8125rem",
                            }}
                          />
                          <Chip
                            label={
                              item.category.charAt(0).toUpperCase() +
                              item.category.slice(1)
                            }
                            size="small"
                            sx={{
                              backgroundColor: "rgba(0, 0, 0, 0.5)",
                              color: "#FFF",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              border: "1px solid #FFF",
                            }}
                          />
                        </Box>

                        {/* Video overlay */}
                        {/* <Box
                          sx={{
                            position: "absolute",
                            bottom: 12,
                            right: 12,
                          }}
                        >
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: "50%",
                              bgcolor: "rgba(0,0,0,0.6)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              transition: "all 0.2s",
                              "&:hover": { bgcolor: "rgba(161,98,7,0.9)" },
                            }}
                          >
                            <PlayCircleOutlineIcon
                              sx={{ color: "#FFF", fontSize: 24 }}
                            />
                          </Box>
                        </Box> */}
                      </Box>

                      <Box sx={{ p: 3 }}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "1.0625rem",
                            color: "#0F172A",
                            mb: 1,
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.875rem",
                            color: "#64748B",
                            lineHeight: 1.7,
                            mb: 2.5,
                          }}
                        >
                          {item.summary}
                        </Typography>
                        <Button
                          size="small"
                          startIcon={<DownloadIcon />}
                          sx={{
                            color: "#A16207",
                            fontSize: "0.8125rem",
                            "&:hover": { bgcolor: "rgba(161,98,7,0.05)" },
                          }}
                        >
                          {item.document}
                        </Button>
                      </Box>
                    </Card>
                  </Box>
                </FadeIn>
              );
            })}
          </Box>

          {/* End marker */}
          <FadeIn>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "flex-start", md: "center" },
                pl: { xs: 2.5, md: 0 },
              }}
            >
              <Chip
                label="Timeline continues..."
                sx={{
                  bgcolor: "#0F172A",
                  color: "#FFF",
                  fontWeight: 600,
                  px: 2,
                }}
              />
            </Box>
          </FadeIn>
        </Container>
      </Box>
    </Box>
  );
}
