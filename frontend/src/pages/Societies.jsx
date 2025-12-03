// src/pages/Societies.jsx
import Sidebar from "../components/Sidebar";
import { Box, Container, Grid, Card, Typography, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function Societies() {
  const { axios, navigate } = useAppContext();
  const [list, setList] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("/api/society");
        setList(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [axios]);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <Sidebar />
      <Box sx={{ flex: 1, ml: { md: "260px" }, p: { xs: 2, md: 4 } }}>
        <Container maxWidth="lg" disableGutters>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}>
            <Typography variant="h4" fontWeight={700}>
              Societies
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate("/society/create")}>
              Create Society
            </Button>
          </Box>

          <Grid container spacing={3}>
            {list.length === 0 && (
              <Grid item xs={12}>
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography color="text.secondary">
                    No societies found.
                  </Typography>
                </Card>
              </Grid>
            )}

            {list.map((s) => (
              <Grid item xs={12} md={4} key={s._id}>
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight={700}>
                    {s.name}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    {s.address}
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => navigate(`/society/${s._id}`)}>
                    View
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
