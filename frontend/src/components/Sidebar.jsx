// src/components/Sidebar.jsx
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
  Avatar,
  Divider,
  Badge,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Assignment as ReportIcon,
  Share as ShareIcon,
  Apartment as SocietyIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";

export default function Sidebar() {
  const { user, navigate, axios } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount] = useState(3);

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      onClick: () => navigate("/dashboard"),
    },
    ...(user?.role !== "admin"
      ? [
          {
            text: "Report Issue",
            icon: <ReportIcon />,
            onClick: () => navigate("/issue/report"),
            badge: unreadCount > 0 ? unreadCount : null,
          },
        ]
      : []),
    {
      text: "Share Resources",
      icon: <ShareIcon />,
      onClick: () => navigate("/share-resources"),
    },
    {
      text: "Societies",
      icon: <SocietyIcon />,
      onClick: () => navigate("/societies"),
    },
  ];

  const sidebarContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "white",
      }}>
      <Box
        sx={{
          p: 2.5,
          textAlign: "center",
          background: "#26a7e7",
          color: "white",
        }}>
        <Typography variant="h6" fontWeight={700}>
          CityPulse
        </Typography>
      </Box>

      <Box sx={{ p: 3, textAlign: "center" }}>
        <Avatar
          sx={{
            width: 70,
            height: 70,
            mx: "auto",
            mb: 1,
            background: "#26a7e7",
            fontSize: 26,
            fontWeight: 600,
          }}>
          {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
        </Avatar>
        <Typography variant="subtitle1" fontWeight={700}>
          {user?.fullName || "User"}
        </Typography>
        <Typography
          variant="caption"
          sx={{ opacity: 0.7, textTransform: "capitalize" }}>
          {user?.role || "member"}
        </Typography>
      </Box>

      <Divider />

      <List sx={{ flex: 1, py: 2 }}>
        {menuItems.map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton
              onClick={item.onClick}
              sx={{
                mx: 1,
                borderRadius: 1.5,
                py: 1,
                "&:hover": { background: "rgba(38,167,231,0.08)" },
              }}>
              <ListItemIcon sx={{ color: "#26a7e7", minWidth: 40 }}>
                {item.badge ? (
                  <Badge badgeContent={item.badge} color="error">
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{ fontSize: 15, fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      {user?.role === "admin" && (
        <Box sx={{ px: 2, py: 2 }}>
          <Typography
            variant="caption"
            fontWeight={700}
            color="textSecondary"
            sx={{ letterSpacing: 0.5 }}>
            ADMIN PANEL
          </Typography>
          <List sx={{ pt: 1 }}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/society/create")}
                sx={{
                  borderRadius: 1.5,
                  "&:hover": { background: "rgba(38,167,231,0.08)" },
                }}>
                <ListItemIcon sx={{ color: "#26a7e7" }}>
                  <SocietyIcon />
                </ListItemIcon>
                <ListItemText primary="Create Society" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin/issues")}
                sx={{
                  borderRadius: 1.5,
                  "&:hover": { background: "rgba(38,167,231,0.08)" },
                }}>
                <ListItemIcon sx={{ color: "#26a7e7" }}>
                  <SettingsIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Issues" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      )}

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ borderColor: "#26a7e7", color: "#26a7e7", borderRadius: 2 }}>
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          width: 260,
          display: { xs: "none", md: "block" },
          position: "fixed",
          height: "100vh",
          boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
          zIndex: 10,
          bgcolor: "white",
        }}>
        {sidebarContent}
      </Box>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}>
        <Box sx={{ width: 260 }}>{sidebarContent}</Box>
      </Drawer>

      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 1300,
        }}>
        <Button
          onClick={() => setMobileOpen(true)}
          sx={{
            bgcolor: "white",
            minWidth: 40,
            width: 40,
            height: 40,
            boxShadow: 2,
            borderRadius: "50%",
          }}>
          <MenuIcon />
        </Button>
      </Box>
    </>
  );
}
