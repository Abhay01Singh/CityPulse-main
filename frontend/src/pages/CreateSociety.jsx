// src/pages/CreateSociety.jsx
import Sidebar from "../components/Sidebar";
import {
  Box,
  Container,
  Card,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function CreateSociety() {
  const { axios, navigate } = useAppContext();
  const [form, setForm] = useState({ name: "", address: "", description: "" });

  const create = async () => {
    try {
      const res = await axios.post("/api/society", form);
      navigate(`/society/${res.data.data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <Sidebar />
      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="sm">
          <Card sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h5" fontWeight={700} mb={2}>
              Create Society
            </Typography>
            <TextField
              fullWidth
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              sx={{ mb: 2 }}
            />
            <Button variant="contained" fullWidth onClick={create}>
              Create
            </Button>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
