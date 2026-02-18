import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  InputAdornment,
  Divider,
  Button,
  Chip,
  Stack,
} from "@mui/material";
import {
  Search,
  Verified,
  ErrorOutline,
  Download,
  FactCheck,
} from "@mui/icons-material";
import { motion } from "motion/react";

const FACT_CHECKS = [
  {
    id: 1,
    claim:
      "Media reports suggested that MG Furniture uses untreated low-grade timber for baby furniture.",
    response:
      "Laboratory tests and procurement records confirm all timber is Grade-A certified, kiln-dried, and treated to international safety standards.",
    evidence: "Timber Audit Report 2025",
    date: "Jan 12, 2026",
  },
  {
    id: 2,
    claim:
      "There were claims of unsafe workspace conditions in the secondary manufacturing unit.",
    response:
      "A surprise OSHA-equivalent inspection in Q4 2025 resulted in a 98/100 safety score. All ventilation and safety systems are fully operational.",
    evidence: "Workspace Safety Audit Q4",
    date: "Dec 05, 2025",
  },
  {
    id: 3,
    claim:
      "Allegations of delayed salary payments for workshop craftsmen during the expansion phase.",
    response:
      "Bank transaction logs and payroll records verify that 100% of employees were paid on or before the 28th of every month.",
    evidence: "Payroll Verification Log",
    date: "Nov 20, 2025",
  },
];

const FactCheckVault = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChecks = FACT_CHECKS.filter(
    (item) =>
      item.claim.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.response.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Box sx={{ py: 8, bgcolor: "background.default", minHeight: "80vh" }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <FactCheck sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />
          <Typography variant="h2" gutterBottom>
            The Fact-Check Vault
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 700, mx: "auto" }}
          >
            We address media narratives and public inquiries with documented
            evidence. Our commitment to transparency means providing the full
            context for every claim.
          </Typography>
        </Box>

        <Box sx={{ mb: 6, display: "flex", justifyContent: "center" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search claims or responses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              sx: { bgcolor: "white", borderRadius: 2 },
            }}
            sx={{ maxWidth: 600 }}
          />
        </Box>

        <Stack spacing={4}>
          {filteredChecks.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper
                sx={{
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <Grid container sx={{ flexWrap: { xs: "wrap", md: "nowrap" } }}>
                  <Grid
                    size={{ xs: 12, md: 5 }}
                    sx={{ p: 4, bgcolor: "rgba(239, 68, 68, 0.03)" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        color: "#ef4444",
                      }}
                    >
                      <ErrorOutline sx={{ mr: 1, fontSize: 20 }} />
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        Media Claim
                      </Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{
                        fontStyle: "italic",
                        color: "text.secondary",
                        lineHeight: 1.7,
                      }}
                    >
                      "{item.claim}"
                    </Typography>
                  </Grid>

                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ display: { xs: "none", md: "block" } }}
                  />

                  <Grid
                    size={{ xs: 12, md: 7 }}
                    sx={{ p: 4, bgcolor: "white", position: "relative" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        mb: 2,
                        color: "primary.main",
                      }}
                    >
                      <Verified sx={{ mr: 1, fontSize: 20 }} />
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        Documented Response
                      </Typography>
                      <Box sx={{ flexGrow: 1 }} />
                      <Typography variant="caption" color="text.secondary">
                        Published: {item.date}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{ mb: 3, fontWeight: 500, lineHeight: 1.7 }}
                    >
                      {item.response}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 2,
                        alignItems: "center",
                      }}
                    >
                      <Chip
                        icon={<Verified sx={{ fontSize: 16 }} />}
                        label="Fact Verified"
                        color="success"
                        size="small"
                        variant="outlined"
                      />
                      <Button
                        variant="text"
                        size="small"
                        startIcon={<Download />}
                        sx={{ fontWeight: 700 }}
                      >
                        {item.evidence}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          ))}

          {filteredChecks.length === 0 && (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography variant="body1" color="text.secondary">
                No matching records found in the vault.
              </Typography>
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  );
};

export default FactCheckVault;
