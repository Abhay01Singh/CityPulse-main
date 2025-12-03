// src/pages/ShareResources.jsx
import Sidebar from "../components/Sidebar";
import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function ShareResources() {
  const { axios } = useAppContext();
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ title: "", desc: "" });

  const submit = async () => {
    try {
      // placeholder: call your API to create a resource
      const res = await axios.post("/api/resource", form).catch(() => null);
      if (res?.data?.data) {
        setResources((prev) => [res.data.data, ...prev]);
        setForm({ title: "", desc: "" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <Sidebar />
      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="lg" disableGutters>
          <Typography variant="h4" fontWeight={700} mb={3}>
            Share Resources
          </Typography>

          <Card sx={{ p: 3, mb: 3, borderRadius: 3 }}>
            <Typography fontWeight={700} mb={1}>
              Share something useful
            </Typography>
            <TextField
              fullWidth
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              placeholder="Description"
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              multiline
              rows={3}
              sx={{ mb: 2 }}
            />
            <Button variant="contained" onClick={submit}>
              Post Resource
            </Button>
          </Card>

          <Grid container spacing={3}>
            {resources.length === 0 && (
              <Grid item xs={12}>
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography color="text.secondary">
                    No resources yet — be the first to share!
                  </Typography>
                </Card>
              </Grid>
            )}
            {resources.map((r, idx) => (
              <Grid item xs={12} md={6} key={idx}>
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography fontWeight={700}>{r.title}</Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}>
                    {r.desc}
                  </Typography>
                  <Button variant="outlined">Contact</Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
