// src/pages/UpdateProfilePhoto.jsx
import Sidebar from "../components/Sidebar";
import {
  Box,
  Container,
  Card,
  Typography,
  Button,
  Avatar,
} from "@mui/material";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function UpdateProfilePhoto() {
  const { axios, user, setUser } = useAppContext();
  const [file, setFile] = useState(null);

  const upload = async () => {
    try {
      const fd = new FormData();
      fd.append("photo", file);
      const res = await axios.post("/api/auth/profile-photo", fd);
      // assume res.data.data has updated user
      setUser(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <Sidebar />
      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="sm">
          <Card sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
            <Avatar
              src={user?.photo}
              sx={{ width: 120, height: 120, mx: "auto", mb: 2 }}
            />
            <Typography variant="h6" fontWeight={700} mb={2}>
              Update Profile Photo
            </Typography>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0])}
              style={{ marginBottom: 12 }}
            />
            <Button variant="contained" onClick={upload} disabled={!file}>
              Upload
            </Button>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
