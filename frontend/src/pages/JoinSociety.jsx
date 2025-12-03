// src/pages/JoinSociety.jsx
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

export default function JoinSociety() {
  const { axios, navigate } = useAppContext();
  const [code, setCode] = useState("");

  const join = async () => {
    try {
      await axios.post("/api/society/join", { code });
      navigate("/societies");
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
              Join Society
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter Society Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button variant="contained" fullWidth onClick={join}>
              Join
            </Button>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
