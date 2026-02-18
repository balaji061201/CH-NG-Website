import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import ArticleIcon from "@mui/icons-material/Article";
import CloseIcon from "@mui/icons-material/Close";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FadeIn from "../components/FadeIn";
import { mediaData } from "../data/mockData";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { mediaimg } from "../components/images/images";

const tabFilters = ["all", "video", "image", "press"];
const tabLabels = ["All", "Videos", "Images", "Press Releases"];

export default function MediaCentre() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMedia, setSelectedMedia] = useState<any>(null);

  const filtered =
    activeTab === 0
      ? mediaData
      : mediaData.filter((item) => item.type === tabFilters[activeTab]);

  const handleClose = () => setSelectedMedia(null);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!selectedMedia) return;
    const currentIndex = filtered.findIndex((m) => m.id === selectedMedia.id);
    const nextIndex = (currentIndex + 1) % filtered.length;
    setSelectedMedia(filtered[nextIndex]);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!selectedMedia) return;
    const currentIndex = filtered.findIndex((m) => m.id === selectedMedia.id);
    const prevIndex = (currentIndex - 1 + filtered.length) % filtered.length;
    setSelectedMedia(filtered[prevIndex]);
  };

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
            backgroundImage: `url(${mediaimg})`,
            backgroundSize: "cover",
            backgroundPosition: "top",
            filter: "brightness(0.5)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <FadeIn>
            <Chip
              label="Authentic Documentation"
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
              Media Centre
            </Typography>
            <Typography
              sx={{
                fontSize: "1.0625rem",
                color: "rgba(255,255,255,0.65)",
                maxWidth: 600,
                lineHeight: 1.8,
              }}
            >
              Workshop photography, founder interviews, employee stories, and
              press releases. All media is authentic and documentary in nature —
              no stock imagery.
            </Typography>
          </FadeIn>
        </Container>
      </Box>

      {/* Content */}
      <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: "#F8FAFC" }}>
        <Container maxWidth="lg">
          {/* Tabs */}
          <FadeIn>
            <Box
              sx={{
                mb: 4,
                p: 0.5,
                width: "100%",
                display: "flex",
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(_, val) => setActiveTab(val)}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{
                  flexGrow: 1,
                  minHeight: 44,
                  "& .MuiTabs-indicator": {
                    bgcolor: "#0F172A",
                    borderRadius: "8px",
                    height: "100%",
                    zIndex: 0,
                  },
                  "& .MuiTab-root": {
                    minHeight: 44,
                    zIndex: 1,
                    px: { xs: 2, md: 3 },
                    color: "#64748B",
                    "&.Mui-selected": { color: "#FFF" },
                  },
                }}
              >
                {tabLabels.map((label) => (
                  <Tab key={label} label={label} />
                ))}
              </Tabs>
            </Box>
          </FadeIn>

          <FadeIn>
            <Typography sx={{ fontSize: "0.875rem", color: "#94A3B8", mb: 3 }}>
              {filtered.length} items
            </Typography>
          </FadeIn>

          {/* Masonry Grid */}
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 350: 1, 600: 2, 900: 3 }}
          >
            <Masonry gutter="16px">
              {filtered.map((item, index) => (
                <FadeIn key={item.id} delay={index * 60} sx={{ width: "100%" }}>
                  <Card
                    onClick={() => setSelectedMedia(item)}
                    sx={{
                      overflow: "hidden",
                      border: "1px solid #E2E8F0",
                      transition: "all 0.3s",
                      cursor: "pointer",
                      position: "relative",
                      "& .media-overlay": {
                        opacity: 0,
                        transition: "opacity 0.3s",
                      },
                      "&:hover": {
                        boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
                        transform: "translateY(-4px)",
                        "& .media-overlay": {
                          opacity: 1,
                        },
                      },
                    }}
                  >
                    <Box sx={{ position: "relative", width: "100%" }}>
                      <CardMedia
                        component="img"
                        image={item.image}
                        alt={item.title}
                        sx={{
                          height:
                            index % 3 === 0 ? 280 : index % 3 === 1 ? 220 : 200,
                          objectFit: "cover",
                        }}
                      />

                      {/* Hover Overlay */}
                      <Box
                        className="media-overlay"
                        sx={{
                          position: "absolute",
                          inset: 0,
                          bgcolor: "rgba(15, 23, 42, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          zIndex: 2,
                        }}
                      >
                        {item.type === "video" ? (
                          <PlayArrowIcon sx={{ color: "#FFF", fontSize: 48 }} />
                        ) : item.type === "image" ? (
                          <ZoomInIcon sx={{ color: "#FFF", fontSize: 48 }} />
                        ) : (
                          <ArticleIcon sx={{ color: "#FFF", fontSize: 48 }} />
                        )}
                      </Box>
                      {/* Type badge */}
                      <Box sx={{ position: "absolute", top: 10, left: 10 }}>
                        <Chip
                          icon={
                            item.type === "video" ? (
                              <PlayArrowIcon
                                sx={{
                                  fontSize: "16px !important",
                                  color: "#FFF !important",
                                }}
                              />
                            ) : item.type === "press" ? (
                              <ArticleIcon
                                sx={{
                                  fontSize: "16px !important",
                                  color: "#FFF !important",
                                }}
                              />
                            ) : (
                              <PhotoCameraIcon
                                sx={{
                                  fontSize: "16px !important",
                                  color: "#FFF !important",
                                }}
                              />
                            )
                          }
                          label={
                            item.type === "press"
                              ? "Press"
                              : item.type === "video"
                                ? "Video"
                                : "Photo"
                          }
                          size="small"
                          sx={{
                            bgcolor:
                              item.type === "video"
                                ? "rgba(161,98,7,0.9)"
                                : item.type === "press"
                                  ? "rgba(37,99,235,0.9)"
                                  : "rgba(15,23,42,0.8)",
                            color: "#FFF",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                          }}
                        />
                      </Box>

                      {/* Video play button */}
                      {item.type === "video" && (
                        <Box
                          sx={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: "50%",
                              bgcolor: "rgba(0,0,0,0.5)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backdropFilter: "blur(4px)",
                              transition: "all 0.2s",
                              "&:hover": {
                                bgcolor: "rgba(161,98,7,0.9)",
                                transform: "scale(1.1)",
                              },
                            }}
                          >
                            <PlayArrowIcon
                              sx={{ color: "#FFF", fontSize: 32 }}
                            />
                          </Box>
                        </Box>
                      )}

                      {/* Duration */}
                      {item.type === "video" && item.duration && (
                        <Box sx={{ position: "absolute", bottom: 8, right: 8 }}>
                          <Chip
                            label={item.duration}
                            size="small"
                            sx={{
                              bgcolor: "rgba(0,0,0,0.75)",
                              color: "#FFF",
                              fontSize: "0.75rem",
                              height: 24,
                            }}
                          />
                        </Box>
                      )}
                    </Box>

                    <Box sx={{ p: 2.5 }}>
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          color: "#94A3B8",
                          mb: 0.5,
                          fontWeight: 500,
                        }}
                      >
                        {item.date}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "0.9375rem",
                          color: "#0F172A",
                          mb: 1,
                          lineHeight: 1.4,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.8125rem",
                          color: "#64748B",
                          lineHeight: 1.6,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Card>
                </FadeIn>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </Container>
      </Box>

      {/* Media Viewer Dialog */}
      <Dialog
        open={Boolean(selectedMedia)}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            overflow: "hidden",
            bgcolor: selectedMedia?.type === "video" ? "#000" : "#FFF",
          },
        }}
      >
        <IconButton
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 12,
            top: 12,
            zIndex: 10,
            color: selectedMedia?.type === "video" ? "#FFF" : "#0F172A",
            bgcolor:
              selectedMedia?.type === "video"
                ? "rgba(0,0,0,0.5)"
                : "rgba(255,255,255,0.8)",
            "&:hover": {
              bgcolor:
                selectedMedia?.type === "video"
                  ? "rgba(0,0,0,0.8)"
                  : "rgba(255,255,255,1)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent sx={{ p: 0 }}>
          {selectedMedia?.type === "video" && (
            <Box sx={{ position: "relative", pt: "56.25%", bgcolor: "#000" }}>
              {selectedMedia.videoUrl?.toString().includes("http") ? (
                <iframe
                  src={`${selectedMedia.videoUrl}?autoplay=1`}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                  title={selectedMedia.title}
                  allow="autoplay; fullscreen"
                />
              ) : (
                <Box
                  component="video"
                  src={selectedMedia.videoUrl}
                  controls
                  autoPlay
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              )}
            </Box>
          )}

          {selectedMedia?.type === "image" && (
            <Box
              component="img"
              src={selectedMedia.image}
              alt={selectedMedia.title}
              sx={{
                width: "100%",
                height: "auto",
                maxHeight: "80vh",
                display: "block",
                objectFit: "contain",
              }}
            />
          )}

          {selectedMedia?.type === "press" && (
            <Box sx={{ bgcolor: "#FFF" }}>
              <Box
                component="img"
                src={selectedMedia.image}
                alt={selectedMedia.title}
                sx={{
                  width: "100%",
                  height: { xs: 200, md: 350 },
                  objectFit: "cover",
                }}
              />
              <Box sx={{ p: { xs: 3, md: 5 } }}>
                <Stack spacing={2}>
                  <Typography
                    variant="overline"
                    color="primary"
                    fontWeight={700}
                  >
                    Press Release • {selectedMedia.date}
                  </Typography>
                  <Typography variant="h4" fontWeight={800}>
                    {selectedMedia.title}
                  </Typography>
                  <Box
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.8,
                      fontSize: "1.1rem",
                      "& h2": {
                        color: "text.primary",
                        fontSize: "1.5rem",
                        mt: 4,
                        mb: 2,
                      },
                      "& p": { mb: 2 },
                      "& ul": { pl: 3, mb: 2 },
                    }}
                    dangerouslySetInnerHTML={{
                      __html: selectedMedia.content || "",
                    }}
                  />
                </Stack>
              </Box>
            </Box>
          )}

          {/* Footer Info for non-press */}
          {selectedMedia?.type !== "press" && (
            <Box
              sx={{
                p: 3,
                bgcolor: selectedMedia?.type === "video" ? "#111" : "#F8FAFC",
                color: selectedMedia?.type === "video" ? "#FFF" : "#0F172A",
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                {selectedMedia?.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  opacity: 0.8,
                  mt: 0.5,
                  color:
                    selectedMedia?.type === "video" ? "#94A3B8" : "#64748B",
                }}
              >
                {selectedMedia?.date} • {selectedMedia?.description}
              </Typography>
            </Box>
          )}
        </DialogContent>

        {/* Navigation Controls */}
        {filtered.length > 1 && (
          <>
            <IconButton
              onClick={handlePrev}
              sx={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                color: "#FFF",
                bgcolor: "rgba(0,0,0,0.3)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
                display: { xs: "none", md: "flex" },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                color: "#FFF",
                bgcolor: "rgba(0,0,0,0.3)",
                "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
                display: { xs: "none", md: "flex" },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: 40 }} />
            </IconButton>

            {/* Mobile Navigation Bar */}
            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                justifyContent: "space-between",
                p: 1.5,
                borderTop: "1px solid",
                borderColor:
                  selectedMedia?.type === "video"
                    ? "rgba(255,255,255,0.1)"
                    : "#E2E8F0",
                bgcolor: selectedMedia?.type === "video" ? "#000" : "#FFF",
              }}
            >
              <IconButton onClick={handlePrev} color="inherit">
                <ChevronLeftIcon />
              </IconButton>
              <Typography
                variant="body2"
                sx={{ alignSelf: "center", opacity: 0.7 }}
              >
                {filtered.findIndex((m) => m.id === selectedMedia?.id) + 1} /{" "}
                {filtered.length}
              </Typography>
              <IconButton onClick={handleNext} color="inherit">
                <ChevronRightIcon />
              </IconButton>
            </Box>
          </>
        )}
      </Dialog>
    </Box>
  );
}
