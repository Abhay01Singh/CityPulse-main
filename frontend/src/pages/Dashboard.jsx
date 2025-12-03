// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  Button,
  List,
  ListItem,
  Chip,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Tooltip,
} from "@mui/material";
import {
  WarningAmber as WarningIcon,
  Info as InfoIcon,
  Share as ShareIcon,
  Event as EventIcon,
  ThumbUp as ThumbUpIcon,
} from "@mui/icons-material";

import Sidebar from "../components/Sidebar";

// Use the uploaded image path as a hero / illustration
const HERO_IMAGE_URL = "/mnt/data/9fb36c70-8da2-4f7d-b57b-374252f84e86.png";

export default function Dashboard() {
  const { axios, user } = useAppContext();
  const [issues, setIssues] = useState([]);
  const [society, setSociety] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openReportDialog, setOpenReportDialog] = useState(false);
  const [reportFormData, setReportFormData] = useState({
    title: "",
    description: "",
    category: "general",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const high = await axios.get("/api/issue?status=pending&priority=high");
        setAlerts(high.data.data || []);
        const all = await axios.get("/api/issue");
        setIssues(all.data.data || []);
        if (user?.societyId) {
          const s = await axios.get(`/api/society/${user.societyId}`);
          setSociety(s.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user, axios]);

  const allowReport = user?.role === "citizen" || user?.role === "moderator";

  const handleUpvote = async (id) => {
    try {
      await axios.post(`/api/issue/${id}/upvote`);
      setIssues((prev) =>
        prev.map((i) =>
          i._id === id
            ? { ...i, upvotes: [...(i.upvotes || []), user?._id || "x"] }
            : i
        )
      );
    } catch (err) {
      setSnackbar({ open: true, message: "Upvote failed", severity: "error" });
    }
  };

  const handleSubmitReport = async () => {
    try {
      const fd = new FormData();
      fd.append("title", reportFormData.title);
      fd.append("description", reportFormData.description);
      fd.append("category", reportFormData.category);
      if (user?.societyId) fd.append("societyId", user.societyId);
      const res = await axios.post("/api/issue", fd);
      setIssues((p) => [res.data.data, ...p]);
      setSnackbar({
        open: true,
        message: "Issue reported",
        severity: "success",
      });
      setReportFormData({ title: "", description: "", category: "general" });
      setOpenReportDialog(false);
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Error",
        severity: "error",
      });
    }
  };

  const getPriorityColor = (p) =>
    p === "high" ? "error" : p === "medium" ? "warning" : "info";
  const getStatusColor = (s) =>
    s === "pending" ? "warning" : s === "in-progress" ? "info" : "success";

  if (loading) {
    return (
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box
          sx={{
            flex: 1,
            ml: { md: "260px" },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "70vh",
          }}>
          <Typography>Loading...</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", bgcolor: "#f7f9fc", minHeight: "100vh" }}>
      <Sidebar />

      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="lg" disableGutters>
          <Box sx={{ display: "flex", gap: 3, alignItems: "center", mb: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight={700}>
                Good morning, {user?.fullName || "User"}
              </Typography>
              <Typography color="text.secondary">
                {society?.address || "Downtown, Metro City"}
              </Typography>
            </Box>
            <Box
              sx={{
                width: { xs: 0, md: 220 },
                display: { xs: "none", md: "block" },
              }}>
              <img
                src={HERO_IMAGE_URL}
                alt="hero"
                style={{ width: "100%", borderRadius: 12, objectFit: "cover" }}
              />
            </Box>
          </Box>

          <TextField
            placeholder="Search issues, events, resources..."
            fullWidth
            sx={{
              mb: 4,
              "& .MuiOutlinedInput-root": {
                background: "#fff",
                borderRadius: 2,
              },
            }}
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              {alerts.length > 0 && (
                <Card
                  sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: 3,
                    background: "linear-gradient(135deg,#fff3cd,#ffe8a1)",
                  }}>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <WarningIcon sx={{ fontSize: 34, color: "#ff9800" }} />
                    <Box>
                      <Typography variant="h6" fontWeight={700}>
                        High Priority Alert
                      </Typography>
                      <Typography fontWeight={600}>
                        {alerts[0].title}
                      </Typography>
                      <Typography color="text.secondary">
                        {alerts[0].description}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              )}

              <Card sx={{ p: 3, mb: 3, borderRadius: 3 }}>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <InfoIcon color="primary" />
                  <Typography variant="h6" fontWeight={700}>
                    Public Service Announcement
                  </Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                  Stay informed about updates and announcements in your
                  community
                </Typography>
              </Card>

              <Typography variant="h6" fontWeight={700} mb={2}>
                Recent Reported Issues
              </Typography>
              <Card sx={{ p: 3 }}>
                <List>
                  {issues.slice(0, 6).map((issue) => (
                    <Box key={issue._id}>
                      <ListItem sx={{ display: "block", py: 2 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 2,
                          }}>
                          <Typography fontWeight={700}>
                            {issue.title}
                          </Typography>
                          <Chip
                            label={issue.priority?.toUpperCase()}
                            size="small"
                            color={getPriorityColor(issue.priority)}
                            variant="outlined"
                          />
                        </Box>
                        <Typography color="text.secondary" sx={{ mt: 1 }}>
                          {issue.description}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                          <Chip
                            label={issue.status?.toUpperCase()}
                            size="small"
                            color={getStatusColor(issue.status)}
                          />
                          <Button
                            size="small"
                            startIcon={<ThumbUpIcon />}
                            onClick={() => handleUpvote(issue._id)}>
                            {issue.upvotes?.length || 0}
                          </Button>
                        </Box>
                      </ListItem>
                      <Divider />
                    </Box>
                  ))}
                </List>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  p: 3,
                  mb: 3,
                  borderRadius: 3,
                  background: "linear-gradient(135deg,#e3f2fd,#bbdefb)",
                }}>
                <Typography variant="h6" fontWeight={700} align="center" mb={2}>
                  Report an Issue
                </Typography>
                <Tooltip title={!allowReport ? "Admins cannot report" : ""}>
                  <span>
                    <Button
                      fullWidth
                      variant="contained"
                      disabled={!allowReport}
                      sx={{ background: "#26a7e7" }}
                      onClick={() => setOpenReportDialog(true)}>
                      Submit Report
                    </Button>
                  </span>
                </Tooltip>
              </Card>

              <Card sx={{ p: 3, mb: 3 }}>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <ShareIcon color="primary" sx={{ fontSize: 32 }} />
                  <Box>
                    <Typography fontWeight={700}>Share a Resource</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Help your neighbors.
                    </Typography>
                  </Box>
                </Box>
              </Card>

              <Card sx={{ p: 3 }}>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <EventIcon sx={{ fontSize: 28, color: "#26a7e7" }} />
                  <Typography variant="h6" fontWeight={700}>
                    Upcoming Events
                  </Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                  <Box
                    sx={{
                      background: "#26a7e7",
                      color: "#fff",
                      p: 1.25,
                      borderRadius: 1,
                      minWidth: 50,
                      textAlign: "center",
                    }}>
                    <Typography variant="caption">JUL</Typography>
                    <Typography variant="h6">28</Typography>
                  </Box>
                  <Box>
                    <Typography fontWeight={700}>Community Meetup</Typography>
                    <Typography variant="caption" color="text.secondary">
                      9 AM - City Hall
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Box
                    sx={{
                      background: "#26a7e7",
                      color: "#fff",
                      p: 1.25,
                      borderRadius: 1,
                      minWidth: 50,
                      textAlign: "center",
                    }}>
                    <Typography variant="caption">AUG</Typography>
                    <Typography variant="h6">03</Typography>
                  </Box>
                  <Box>
                    <Typography fontWeight={700}>Park Cleanup Drive</Typography>
                    <Typography variant="caption" color="text.secondary">
                      8 AM - Waterfront Park
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>

          <Dialog
            open={openReportDialog}
            onClose={() => setOpenReportDialog(false)}
            maxWidth="sm"
            fullWidth>
            <DialogTitle>Report an Issue</DialogTitle>
            <DialogContent>
              <Box
                sx={{
                  mt: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}>
                <TextField
                  label="Issue Title"
                  fullWidth
                  value={reportFormData.title}
                  onChange={(e) =>
                    setReportFormData({
                      ...reportFormData,
                      title: e.target.value,
                    })
                  }
                />
                <TextField
                  label="Description"
                  fullWidth
                  multiline
                  rows={4}
                  value={reportFormData.description}
                  onChange={(e) =>
                    setReportFormData({
                      ...reportFormData,
                      description: e.target.value,
                    })
                  }
                />
                <TextField
                  select
                  label="Category"
                  fullWidth
                  value={reportFormData.category}
                  onChange={(e) =>
                    setReportFormData({
                      ...reportFormData,
                      category: e.target.value,
                    })
                  }
                  SelectProps={{ native: true }}>
                  <option value="general">General</option>
                  <option value="sanitation">Sanitation</option>
                  <option value="safety">Safety</option>
                  <option value="traffic">Traffic</option>
                  <option value="infrastructure">Infrastructure</option>
                </TextField>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenReportDialog(false)}>Cancel</Button>
              <Button variant="contained" onClick={handleSubmitReport}>
                Submit
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbar.open}
            autoHideDuration={4000}
            onClose={() => setSnackbar({ ...snackbar, open: false })}>
            <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
          </Snackbar>
        </Container>
      </Box>
    </Box>
  );
}
