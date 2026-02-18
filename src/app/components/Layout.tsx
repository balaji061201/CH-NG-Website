import React, { useState, useEffect } from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Container from "@mui/material/Container";
import Fab from "@mui/material/Fab";
import Divider from "@mui/material/Divider";
import Zoom from "@mui/material/Zoom";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import TimelineIcon from "@mui/icons-material/Timeline";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import CampaignIcon from "@mui/icons-material/Campaign";
import DescriptionIcon from "@mui/icons-material/Description";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import HomeIcon from "@mui/icons-material/Home";
import CloseIcon from "@mui/icons-material/Close";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import Grid from "@mui/material/Grid";
import { latestStatements } from "../data/mockData";

const navItems = [
  { label: "Chronology", path: "/chronology", icon: <TimelineIcon /> },
  { label: "Fact-Check Vault", path: "/fact-check", icon: <FactCheckIcon /> },
  { label: "Legacy", path: "/legacy", icon: <HistoryEduIcon /> },
  { label: "Media", path: "/media", icon: <CampaignIcon /> },
  { label: "Documents", path: "/documents", icon: <DescriptionIcon /> },
  { label: "Contact", path: "/contact", icon: <ContactMailIcon /> },
];

export default function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [statementDrawerOpen, setStatementDrawerOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
      }}
    >
      {/* AppBar */}
      <AppBar
        position="sticky"
        sx={{
          bgcolor: "#0F172A",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "0px",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 } }}>
            {isMobile && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => setDrawerOpen(true)}
                sx={{ mr: 1 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            <Box
              component={Link}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                mr: 4,
                textDecoration: "none",
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "8px",
                  background:
                    "linear-gradient(135deg, #A16207 0%, #CA8A04 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mr: 1.5,
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: "#FFF",
                }}
              >
                CC
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#FFF",
                    lineHeight: 1.2,
                    letterSpacing: "0.02em",
                  }}
                >
                  Ch'ng Chronicles
                </Typography>
                {!isMobile && (
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      color: "rgba(255,255,255,0.5)",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    Transparency & Legacy
                  </Typography>
                )}
              </Box>
            </Box>

            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  flexGrow: 1,
                  justifyContent: "center",
                }}
              >
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    startIcon={React.cloneElement(item.icon, {
                      sx: { fontSize: "18px !important" },
                    })}
                    sx={{
                      color:
                        location.pathname === item.path
                          ? "#FFF"
                          : "rgba(255,255,255,0.65)",
                      fontSize: "0.8125rem",
                      px: 1.5,
                      py: 0.75,
                      borderRadius: "8px",
                      bgcolor:
                        location.pathname === item.path
                          ? "rgba(255,255,255,0.1)"
                          : "transparent",
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.08)",
                        color: "#FFF",
                      },
                      minWidth: "auto",
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            <Box sx={{ flexGrow: isMobile ? 1 : 0 }} />

            {!isMobile && (
              <Button
                variant="contained"
                component={Link}
                to="/fact-check"
                startIcon={<AnnouncementIcon />}
                sx={{
                  color: "primary.main",
                  backgroundColor: "background.paper",
                  fontSize: "0.8125rem",
                  px: 2.5,
                  "&:hover": {
                    color: "background.default",
                    backgroundColor: "primary.main",
                  },
                }}
              >
                Latest Statement
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 300, bgcolor: "#0F172A", color: "#FFF" },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "6px",
                background: "linear-gradient(135deg, #A16207 0%, #CA8A04 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.5,
                fontWeight: 800,
                fontSize: "0.85rem",
                color: "#FFF",
              }}
            >
              CC
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
              Ch'ng Chronicles
            </Typography>
          </Box>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{ color: "#FFF" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <List>
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/"
              onClick={() => setDrawerOpen(false)}
              selected={location.pathname === "/"}
              sx={{
                py: 1.5,
                "&.Mui-selected": { bgcolor: "rgba(255,255,255,0.1)" },
                "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
              }}
            >
              <ListItemIcon
                sx={{ color: "rgba(255,255,255,0.7)", minWidth: 40 }}
              >
                <HomeIcon />
              </ListItemIcon>
              <ListItemText
                primary="Home"
                sx={{ "& .MuiListItemText-primary": { color: "#FFF" } }}
              />
            </ListItemButton>
          </ListItem>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
                selected={location.pathname === item.path}
                sx={{
                  py: 1.5,
                  "&.Mui-selected": { bgcolor: "rgba(255,255,255,0.1)" },
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                }}
              >
                <ListItemIcon
                  sx={{ color: "rgba(255,255,255,0.7)", minWidth: 40 }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{ "& .MuiListItemText-primary": { color: "#FFF" } }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", my: 1 }} />
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                setDrawerOpen(false);
                setStatementDrawerOpen(true);
              }}
              sx={{
                py: 2,
                bgcolor: "rgba(161, 98, 7, 0.15)",
                "&:hover": { bgcolor: "rgba(161, 98, 7, 0.25)" },
                mx: 1,
                borderRadius: "12px",
                width: "auto",
              }}
            >
              <ListItemIcon sx={{ color: "#FBBF24", minWidth: 40 }}>
                <AnnouncementIcon />
              </ListItemIcon>
              <ListItemText
                primary="Latest Statement"
                sx={{
                  "& .MuiListItemText-primary": {
                    color: "#FFF",
                    fontWeight: 700,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      {/* Latest Statement Drawer */}
      <Drawer
        anchor="bottom"
        open={statementDrawerOpen}
        onClose={() => setStatementDrawerOpen(false)}
        PaperProps={{
          sx: {
            borderTopLeftRadius: "24px",
            borderTopRightRadius: "24px",
            maxHeight: "85vh",
            bgcolor: "#F8FAFC",
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
            <Box>
              <Typography variant="h6" fontWeight={800} color="#0F172A">
                Latest Statements
              </Typography>
              <Typography variant="body2" color="#64748B">
                Official institutional updates
              </Typography>
            </Box>
            <IconButton onClick={() => setStatementDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Stack spacing={2} sx={{ mb: 2 }}>
            {latestStatements.map((statement) => (
              <Paper
                key={statement.id}
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: "16px",
                  border: "1px solid #E2E8F0",
                  transition: "all 0.2s",
                  "&:hover": {
                    borderColor: "#A16207",
                    bgcolor: "rgba(161,98,7,0.02)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#A16207",
                    mb: 1,
                  }}
                >
                  {statement.date}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "#0F172A",
                    mb: 1,
                    lineHeight: 1.4,
                  }}
                >
                  {statement.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color: "#475569",
                    lineHeight: 1.6,
                    mb: 2,
                  }}
                >
                  {statement.excerpt}
                </Typography>
                <Button
                  component={Link}
                  to="/fact-check"
                  onClick={() => setStatementDrawerOpen(false)}
                  fullWidth
                  variant="outlined"
                  sx={{
                    borderRadius: "10px",
                    fontWeight: 600,
                    textTransform: "none",
                  }}
                >
                  Read Full Statement
                </Button>
              </Paper>
            ))}
          </Stack>

          <Button
            component={Link}
            to="/fact-check"
            onClick={() => setStatementDrawerOpen(false)}
            fullWidth
            variant="contained"
            sx={{
              py: 1.5,
              borderRadius: "12px",
              bgcolor: "#0F172A",
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            Visit Fact-Check Vault
          </Button>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          bgcolor: "#0F172A",
          color: "rgba(255,255,255,0.7)",
          py: { xs: 4, md: 6 },
          mt: "auto",
        }}
      >
        <Container maxWidth="lg">
          <Box>
            <Grid container>
              <Grid size={{ xs: 12, md: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "6px",
                      background:
                        "linear-gradient(135deg, #A16207 0%, #CA8A04 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mr: 1.5,
                      fontWeight: 800,
                      fontSize: "0.85rem",
                      color: "#FFF",
                    }}
                  >
                    CC
                  </Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: "1rem", color: "#FFF" }}
                  >
                    Ch'ng Chronicles
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.5)",
                    maxWidth: 360,
                  }}
                >
                  A digital institution built to protect a 35-year legacy. Every
                  document verified. Every claim addressed. Transparency through
                  evidence.
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.8125rem",
                    color: "#A16207",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    mb: 2,
                  }}
                >
                  Navigate
                </Typography>
                {navItems.slice(0, 3).map((item) => (
                  <Typography
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={{
                      fontSize: "0.875rem",
                      mb: 1,
                      display: "block",
                      textDecoration: "none",
                      cursor: "pointer",
                      color: "rgba(255,255,255,0.5)",
                      "&:hover": { color: "#FFF" },
                      transition: "color 0.2s",
                    }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.8125rem",
                    color: "#A16207",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    mb: 2,
                  }}
                >
                  Resources
                </Typography>
                {navItems.slice(3).map((item) => (
                  <Typography
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={{
                      fontSize: "0.875rem",
                      mb: 1,
                      display: "block",
                      textDecoration: "none",
                      cursor: "pointer",
                      color: "rgba(255,255,255,0.5)",
                      "&:hover": { color: "#FFF" },
                      transition: "color 0.2s",
                    }}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Grid>
            </Grid>

            {/* <Box>
              <Typography sx={{ fontWeight: 600, fontSize: '0.8125rem', color: '#A16207', textTransform: 'uppercase', letterSpacing: '0.1em', mb: 2 }}>
                Legal
              </Typography>
              <Typography sx={{ fontSize: '0.875rem', mb: 1, color: 'rgba(255,255,255,0.5)' }}>Privacy Policy</Typography>
              <Typography sx={{ fontSize: '0.875rem', mb: 1, color: 'rgba(255,255,255,0.5)' }}>Terms of Use</Typography>
              <Typography sx={{ fontSize: '0.875rem', mb: 1, color: 'rgba(255,255,255,0.5)' }}>Disclaimer</Typography>
            </Box> */}
          </Box>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 4 }} />

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { md: "center" },
              gap: 1,
            }}
          >
            <Typography
              sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.35)" }}
            >
              &copy; {new Date().getFullYear()} Ch'ng Chronicles. All rights
              reserved. MG Furniture Sdn Bhd.
            </Typography>
            <Typography
              sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.35)" }}
            >
              Est. 1991 &middot; Muar, Johor, Malaysia
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Scroll to Top */}
      <Zoom in={showScroll}>
        <Fab
          size="small"
          onClick={scrollToTop}
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            bgcolor: "#0F172A",
            color: "#FFF",
            "&:hover": { bgcolor: "#1E293B" },
            zIndex: 1000,
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>
    </Box>
  );
}
