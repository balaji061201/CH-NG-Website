import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Grid from "@mui/material/Grid";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import DescriptionIcon from "@mui/icons-material/Description";
import FolderIcon from "@mui/icons-material/Folder";
import FadeIn from "../components/FadeIn";
import { documentimg } from "../components/images/images";
import { documentsData } from "../data/mockData";

const categories = [
  "All",
  "Corporate",
  "Financial",
  "Governance",
  "Certification",
  "Compliance",
  "Legal",
  "Statement",
];

const categoryColors: Record<string, string> = {
  Corporate: "#2563EB",
  Financial: "#16A34A",
  Governance: "#7C3AED",
  Certification: "#A16207",
  Compliance: "#0891B2",
  Legal: "#DC2626",
  Statement: "#64748B",
};

export default function DocumentsLibrary() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = documentsData.filter((doc) => {
    const matchesSearch = doc.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCat =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categoryCounts = categories.reduce(
    (acc, cat) => {
      acc[cat] =
        cat === "All"
          ? documentsData.length
          : documentsData.filter((d) => d.category === cat).length;
      return acc;
    },
    {} as Record<string, number>,
  );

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
            backgroundImage: `url(${documentimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.5)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <FadeIn>
            <Chip
              label="Public Records"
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
              Documents Library
            </Typography>
            <Typography
              sx={{
                fontSize: "1.0625rem",
                color: "rgba(255,255,255,0.65)",
                maxWidth: 600,
                lineHeight: 1.8,
              }}
            >
              Access verified corporate records, audited financial statements,
              certifications, and official correspondence. Transparency in
              practice.
            </Typography>
          </FadeIn>
        </Container>
      </Box>

      {/* Content */}
      <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: "#F8FAFC" }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {/* Sidebar */}
            <Grid size={{ xs: 12, md: 3 }}>
              <FadeIn>
                <Card
                  sx={{
                    p: 2.5,
                    border: "1px solid #E2E8F0",
                    mb: { xs: 2, md: 0 },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                      color: "#0F172A",
                      mb: 2,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Categories
                  </Typography>
                  {categories.map((cat) => (
                    <Box
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 1,
                        px: 1.5,
                        borderRadius: "8px",
                        cursor: "pointer",
                        bgcolor:
                          selectedCategory === cat
                            ? "rgba(161,98,7,0.08)"
                            : "transparent",
                        transition: "all 0.2s",
                        "&:hover": {
                          bgcolor:
                            selectedCategory === cat
                              ? "rgba(161,98,7,0.08)"
                              : "#F1F5F9",
                        },
                        mb: 0.5,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                      >
                        <FolderIcon
                          sx={{
                            fontSize: 18,
                            color:
                              selectedCategory === cat ? "#A16207" : "#94A3B8",
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: "0.875rem",
                            fontWeight: selectedCategory === cat ? 600 : 400,
                            color:
                              selectedCategory === cat ? "#A16207" : "#475569",
                          }}
                        >
                          {cat}
                        </Typography>
                      </Box>
                      <Chip
                        label={categoryCounts[cat]}
                        size="small"
                        sx={{
                          height: 22,
                          minWidth: 28,
                          bgcolor:
                            selectedCategory === cat
                              ? "rgba(161,98,7,0.15)"
                              : "#F1F5F9",
                          color:
                            selectedCategory === cat ? "#A16207" : "#94A3B8",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  ))}
                </Card>
              </FadeIn>
            </Grid>

            {/* Table */}
            <Grid size={{ xs: 12, md: 9 }}>
              <FadeIn delay={100}>
                <Card sx={{ border: "1px solid #E2E8F0", overflow: "hidden" }}>
                  {/* Search */}
                  <Box sx={{ p: 2.5, borderBottom: "1px solid #F1F5F9" }}>
                    <TextField
                      fullWidth
                      placeholder="Search documents..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      size="small"
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon sx={{ color: "#94A3B8" }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                      sx={{
                        maxWidth: 400,
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                          bgcolor: "#F8FAFC",
                        },
                      }}
                    />
                  </Box>

                  {/* Table */}
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: "#FAFBFC" }}>
                          <TableCell
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              color: "#64748B",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}
                          >
                            Document
                          </TableCell>
                          <TableCell
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              color: "#64748B",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              display: { xs: "none", sm: "table-cell" },
                            }}
                          >
                            Category
                          </TableCell>
                          <TableCell
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              color: "#64748B",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              display: { xs: "none", md: "table-cell" },
                            }}
                          >
                            Date
                          </TableCell>
                          <TableCell
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              color: "#64748B",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              display: { xs: "none", md: "table-cell" },
                            }}
                          >
                            Size
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              color: "#64748B",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}
                          >
                            Action
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filtered.map((doc) => {
                          const catColor =
                            categoryColors[doc.category] || "#64748B";
                          return (
                            <TableRow
                              key={doc.id}
                              sx={{
                                "&:hover": { bgcolor: "#FAFBFC" },
                                transition: "background 0.2s",
                              }}
                            >
                              <TableCell>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                  }}
                                >
                                  <DescriptionIcon
                                    sx={{ color: catColor, fontSize: 20 }}
                                  />
                                  <Box>
                                    <Typography
                                      sx={{
                                        fontSize: "0.875rem",
                                        fontWeight: 600,
                                        color: "#0F172A",
                                      }}
                                    >
                                      {doc.title}
                                    </Typography>
                                    <Typography
                                      sx={{
                                        fontSize: "0.75rem",
                                        color: "#94A3B8",
                                        display: { sm: "none" },
                                      }}
                                    >
                                      {doc.category} &middot; {doc.date}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell
                                sx={{
                                  display: { xs: "none", sm: "table-cell" },
                                }}
                              >
                                <Chip
                                  label={doc.category}
                                  size="small"
                                  sx={{
                                    bgcolor: `${catColor}12`,
                                    color: catColor,
                                    fontWeight: 600,
                                    fontSize: "0.75rem",
                                    border: `1px solid ${catColor}25`,
                                  }}
                                />
                              </TableCell>
                              <TableCell
                                sx={{
                                  display: { xs: "none", md: "table-cell" },
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "0.8125rem",
                                    color: "#64748B",
                                  }}
                                >
                                  {doc.date}
                                </Typography>
                              </TableCell>
                              <TableCell
                                sx={{
                                  display: { xs: "none", md: "table-cell" },
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "0.8125rem",
                                    color: "#94A3B8",
                                  }}
                                >
                                  {doc.size}
                                </Typography>
                              </TableCell>
                              <TableCell align="right">
                                <Tooltip title="Download Document">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      color: "#A16207",
                                      bgcolor: "rgba(161,98,7,0.08)",
                                      "&:hover": {
                                        bgcolor: "rgba(161,98,7,0.15)",
                                      },
                                    }}
                                  >
                                    <DownloadIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {filtered.length === 0 && (
                    <Box sx={{ textAlign: "center", py: 6 }}>
                      <DescriptionIcon
                        sx={{ fontSize: 48, color: "#CBD5E1", mb: 1 }}
                      />
                      <Typography sx={{ color: "#64748B", fontWeight: 600 }}>
                        No documents found
                      </Typography>
                      <Typography
                        sx={{ color: "#94A3B8", fontSize: "0.875rem" }}
                      >
                        Try adjusting your search or category filter
                      </Typography>
                    </Box>
                  )}

                  {/* Footer */}
                  <Box
                    sx={{
                      px: 2.5,
                      py: 2,
                      borderTop: "1px solid #F1F5F9",
                      bgcolor: "#FAFBFC",
                    }}
                  >
                    <Typography
                      sx={{ fontSize: "0.8125rem", color: "#94A3B8" }}
                    >
                      Showing {filtered.length} of {documentsData.length}{" "}
                      documents
                    </Typography>
                  </Box>
                </Card>
              </FadeIn>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
