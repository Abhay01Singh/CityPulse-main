// src/pages/AdminIssues.jsx
import Sidebar from "../components/Sidebar";
import {
  Box,
  Container,
  Card,
  Typography,
  Button,
  List,
  ListItem,
  Divider,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function AdminIssues() {
  const { axios } = useAppContext();
  const [issues, setIssues] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("/api/issue");
        setIssues(res.data.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [axios]);

  const updateStatus = async (id, status) => {
    try {
      await axios.post(`/api/issue/${id}`, { status });
      setIssues((prev) =>
        prev.map((i) => (i._id === id ? { ...i, status } : i))
      );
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
            Manage Issues
          </Typography>

          <Card sx={{ p: 3, mb: 3 }}>
            <TextField
              placeholder="Search by title"
              fullWidth
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </Card>

          <Card sx={{ p: 2 }}>
            <List disablePadding>
              {issues
                .filter((i) =>
                  i.title.toLowerCase().includes(query.toLowerCase())
                )
                .map((issue) => (
                  <Box key={issue._id}>
                    <ListItem sx={{ display: "block", py: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}>
                        <Typography fontWeight={700}>{issue.title}</Typography>
                        <Typography color="text.secondary">
                          {issue.priority}
                        </Typography>
                      </Box>
                      <Typography color="text.secondary">
                        {issue.description}
                      </Typography>
                      <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() =>
                            updateStatus(issue._id, "in-progress")
                          }>
                          Mark In-Progress
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => updateStatus(issue._id, "resolved")}>
                          Mark Resolved
                        </Button>
                      </Box>
                    </ListItem>
                    <Divider />
                  </Box>
                ))}
            </List>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
