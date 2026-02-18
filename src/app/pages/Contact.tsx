import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Paper, 
  TextField, 
  Button, 
  Stack,
  IconButton
} from '@mui/material';
import { 
  ContactMail, 
  Email, 
  LocationOn, 
  Phone,
  LinkedIn,
  Twitter,
  Facebook
} from '@mui/icons-material';
import { motion } from 'motion/react';

const Contact = () => {
  return (
    <Box sx={{ py: 8, bgcolor: 'background.default', minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <ContactMail sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h2" gutterBottom>Contact Transparency Office</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            For media inquiries, documentation requests, or to speak with our compliance team, 
            please use the official channels below.
          </Typography>
        </Box>

        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper sx={{ p: 4, height: '100%', bgcolor: 'primary.main', color: 'white' }}>
                <Typography variant="h3" sx={{ mb: 4, color: 'warning.main' }}>Institutional Details</Typography>
                
                <Stack spacing={4}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <LocationOn sx={{ color: 'warning.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Headquarters</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        MG Furniture Industrial Estate,<br />
                        Plot 124-B, Woodworking District,<br />
                        Selangor, Malaysia
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Email sx={{ color: 'warning.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Press & Compliance</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>press@mgfurniture.com</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>compliance@mgfurniture.com</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Phone sx={{ color: 'warning.main' }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Switchboard</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>+60 3 5569 1234</Typography>
                    </Box>
                  </Box>
                </Stack>

                <Box sx={{ mt: 8 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, opacity: 0.7 }}>FOLLOW OUR UPDATES</Typography>
                  <Stack direction="row" spacing={1}>
                    <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}><LinkedIn /></IconButton>
                    <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}><Twitter /></IconButton>
                    <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}><Facebook /></IconButton>
                  </Stack>
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper sx={{ p: 4 }}>
                <Typography variant="h3" sx={{ mb: 4 }}>Inquiry Form</Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Full Name" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Organization" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Email Address" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Subject" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField 
                      fullWidth 
                      label="Message / Request for Information" 
                      variant="outlined" 
                      multiline 
                      rows={6} 
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button variant="contained" color="primary" size="large" fullWidth>
                      Submit Official Inquiry
                    </Button>
                  </Grid>
                </Grid>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  * Submissions via this form are logged and tracked by our governance team. 
                  Expect a formal response within 2-3 business days.
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
