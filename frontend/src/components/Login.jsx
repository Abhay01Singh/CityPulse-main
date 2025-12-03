import React, { useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";
import toast from "react-hot-toast";
import {
  Card,
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  InputLabel,
  FormControl,
  IconButton,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import HowToRegIcon from "@mui/icons-material/HowToReg";

const roles = ["citizen", "moderator", "admin"];

const LoginSignup = () => {
  const { axios, navigate, setUser } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("citizen");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (isLogin) {
        response = await axios.post("/api/auth/login", { email, password });
      } else {
        response = await axios.post("/api/auth/signup", {
          fullName,
          email,
          password,
          phone,
          role,
        });
      }
      const data = response.data;
      if (data.success) {
        setUser(data.user);
        if (data.user.role === "admin") navigate("/society/create");
        else navigate("/societies");
        toast.success(isLogin ? "Login successful" : "Signup successful");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg,#f7faff 65%,#e6effd 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}>
      <Card
        sx={{
          maxWidth: 400,
          width: "100%",
          p: 4,
          borderRadius: 4,
          boxShadow: 3,
        }}>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <IconButton size="large" color="primary">
            {isLogin ? (
              <LockOpenIcon fontSize="large" />
            ) : (
              <HowToRegIcon fontSize="large" />
            )}
          </IconButton>
        </Box>
        <Typography variant="h5" align="center" fontWeight={600} mb={1}>
          {isLogin ? "Login to CityPulse" : "Signup for CityPulse"}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          mb={2}>
          Welcome to the CityPulse community hub!
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {!isLogin && (
            <>
              <TextField
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                variant="outlined"
                fullWidth
                required
              />
              <TextField
                label="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                variant="outlined"
                fullWidth
                required
              />
              <FormControl fullWidth>
                <InputLabel id="role-label">Role</InputLabel>
                <Select
                  labelId="role-label"
                  value={role}
                  label="Role"
                  onChange={(e) => setRole(e.target.value)}
                  required
                  sx={{ background: "#f7faff" }}>
                  {roles.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          )}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            fullWidth
            required
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            variant="outlined"
            fullWidth
            required
          />
          <Button
            variant="contained"
            size="large"
            type="submit"
            sx={{
              mt: 2,
              background: "#26a7e7",
              color: "white",
              fontWeight: 600,
            }}
            fullWidth>
            {isLogin ? "Login" : "Signup"}
          </Button>
        </Box>
        <ToggleButtonGroup
          value={isLogin ? "login" : "signup"}
          exclusive
          onChange={(_, val) => setIsLogin(val === "login")}
          sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          <ToggleButton value="login" sx={{ fontWeight: 500 }}>
            Login
          </ToggleButton>
          <ToggleButton value="signup" sx={{ fontWeight: 500 }}>
            Signup
          </ToggleButton>
        </ToggleButtonGroup>
      </Card>
    </Box>
  );
};

export default LoginSignup;
