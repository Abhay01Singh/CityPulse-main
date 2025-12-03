// src/pages/SocietyDetails.jsx
import Sidebar from "../components/Sidebar";
import { Box, Container, Card, Typography, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function SocietyDetails() {
  const { id } = useParams();
  const { axios, user, navigate } = useAppContext();
  const [society, setSociety] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`/api/society/${id}`);
        setSociety(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id, axios]);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <Sidebar />
      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="lg" disableGutters>
          <Card sx={{ p: 3, borderRadius: 3 }}>
            {!society ? (
              <Typography>Loading...</Typography>
            ) : (
              <>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}>
                  <Box>
                    <Typography variant="h4" fontWeight={700}>
                      {society.name}
                    </Typography>
                    <Typography color="text.secondary">
                      {society.address}
                    </Typography>
                  </Box>
                  <Box>
                    {user?.role === "admin" && (
                      <Button
                        variant="contained"
                        onClick={() => navigate(`/society/${id}/profile`)}>
                        Update Profile
                      </Button>
                    )}
                    <Button sx={{ ml: 1 }} variant="outlined">
                      Join
                    </Button>
                  </Box>
                </Box>

                <Typography variant="h6" fontWeight={700} sx={{ mt: 2 }}>
                  About
                </Typography>
                <Typography color="text.secondary">
                  {society.description || "No description provided."}
                </Typography>
              </>
            )}
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
