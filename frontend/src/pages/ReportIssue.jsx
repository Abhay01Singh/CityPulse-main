import { useState, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Container,
  Step,
  Stepper,
  StepLabel,
  Chip,
  Grid,
  Alert,
} from "@mui/material";
import {
  CloudUpload as CloudUploadIcon,
  Description as DescriptionIcon,
  LocationOn as LocationIcon,
} from "@mui/icons-material";
import Sidebar from "../components/Sidebar";

const steps = ["Details", "Location", "Images", "Review"];
const categories = [
  { value: "infrastructure", label: "Infrastructure" },
  { value: "sanitation", label: "Sanitation" },
  { value: "safety", label: "Safety & Security" },
  { value: "traffic", label: "Traffic & Roads" },
  { value: "utilities", label: "Water/Electricity" },
  { value: "parks", label: "Parks & Recreation" },
  { value: "other", label: "Other" },
];

export default function ReportIssue() {
  const { axios, user, navigate } = useAppContext();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  // Restrict admin from reporting
  if (user && user.role === "admin") {
    return (
      <Box sx={{ display: "flex", minHeight: "100vh", background: "#f5f5f5" }}>
        <Sidebar />
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "100vh",
            }}>
            <Typography variant="h6" color="error">
              Admins cannot report issues.
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  }

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "infrastructure",
    location: {
      address: "",
      lat: null,
      lng: null,
    },
    images: [],
  });

  const handleNextStep = () => {
    if (activeStep === 0 && !formData.title) {
      setError("Please enter an issue title");
      return;
    }
    if (activeStep === 1 && !formData.location.address) {
      setError("Please enter a location");
      return;
    }
    setError("");
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBackStep = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("location.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        location: { ...prev.location, [field]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            location: {
              ...prev.location,
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          }));
          alert("Location captured!");
        },
        () => {
          alert("Unable to get your location. Please enter manually.");
        }
      );
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      const submitFormData = new FormData();
      submitFormData.append("title", formData.title);
      submitFormData.append("description", formData.description);
      submitFormData.append("category", formData.category);
      submitFormData.append("location", JSON.stringify(formData.location));

      // Add images
      formData.images.forEach((image, index) => {
        submitFormData.append("images", image);
      });

      // Add society ID if user belongs to a society
      if (user?.societyId) {
        submitFormData.append("societyId", user.societyId);
      }

      await axios.post("/api/issue", submitFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Issue reported successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Error reporting issue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        minHeight: "100vh",
        background: "#f5f5f5",
      }}>
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          width: { xs: "100%", md: "calc(100% - 280px)" },
          p: { xs: 2, sm: 3, md: 4 },
          overflowX: "hidden",
        }}>
        <Container maxWidth="md" disableGutters>
          <Card
            sx={{
              p: { xs: 2.5, sm: 3, md: 4 },
              borderRadius: 3,
            }}>
            <Box sx={{ textAlign: "center", mb: { xs: 2.5, md: 4 } }}>
              <DescriptionIcon
                sx={{
                  fontSize: { xs: 40, md: 48 },
                  color: "#26a7e7",
                  mb: 2,
                }}
              />
              <Typography
                variant="h5"
                fontWeight={600}
                mb={1}
                sx={{ fontSize: { xs: "1.25rem", md: "1.5rem" } }}>
                Report an Issue
              </Typography>
              <Typography
                color="textSecondary"
                sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                Help improve your community by reporting issues
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Stepper */}
            <Stepper
              activeStep={activeStep}
              sx={{
                mb: { xs: 2.5, md: 4 },
                "& .MuiStepLabel-label": {
                  fontSize: { xs: "0.75rem", md: "0.875rem" },
                },
              }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Step Content */}
            <Box sx={{ minHeight: { xs: 250, md: 300 } }}>
              {/* Step 1: Details */}
              {activeStep === 0 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <TextField
                    label="Issue Title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    fullWidth
                    placeholder="e.g., Pothole on Main Street"
                    required
                    size="small"
                    sx={{ fontSize: { xs: "0.875rem" } }}
                  />
                  <TextField
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Describe the issue in detail..."
                    size="small"
                    sx={{ fontSize: { xs: "0.875rem" } }}
                  />
                  <Box>
                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Category
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                      }}>
                      {categories.map((cat) => (
                        <Chip
                          key={cat.value}
                          label={cat.label}
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              category: cat.value,
                            }))
                          }
                          color={
                            formData.category === cat.value
                              ? "primary"
                              : "default"
                          }
                          variant={
                            formData.category === cat.value
                              ? "filled"
                              : "outlined"
                          }
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>
              )}

              {/* Step 2: Location */}
              {activeStep === 1 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <TextField
                    label="Location Address"
                    name="location.address"
                    value={formData.location.address}
                    onChange={handleInputChange}
                    fullWidth
                    placeholder="Enter the location or area name"
                    required
                    size="small"
                    sx={{ fontSize: { xs: "0.875rem" } }}
                    InputProps={{
                      startAdornment: (
                        <LocationIcon
                          sx={{
                            mr: 1,
                            color: "#26a7e7",
                            fontSize: { xs: 20, md: 24 },
                          }}
                        />
                      ),
                    }}
                  />
                  <Button
                    variant="outlined"
                    onClick={handleGetLocation}
                    sx={{
                      mt: 2,
                      fontSize: { xs: "0.875rem", md: "1rem" },
                      p: { xs: "8px 12px", md: "10px 16px" },
                    }}>
                    📍 Get My Current Location
                  </Button>
                  {formData.location.lat && formData.location.lng && (
                    <Typography
                      variant="body2"
                      color="success.main"
                      sx={{ fontSize: { xs: "0.8rem", md: "0.875rem" } }}>
                      ✓ Location captured: ({formData.location.lat.toFixed(4)},
                      {formData.location.lng.toFixed(4)})
                    </Typography>
                  )}
                </Box>
              )}

              {/* Step 3: Images */}
              {activeStep === 2 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                      p: { xs: 1.5, md: 2 },
                      fontSize: { xs: "0.875rem", md: "1rem" },
                      textTransform: "none",
                    }}>
                    Choose Images (Up to 4)
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    hidden
                  />

                  {formData.images.length > 0 && (
                    <Box>
                      <Typography
                        variant="subtitle2"
                        fontWeight={600}
                        mb={2}
                        sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                        Attached Images ({formData.images.length}/4)
                      </Typography>
                      <Grid container spacing={{ xs: 1, md: 2 }}>
                        {formData.images.map((image, index) => (
                          <Grid item xs={6} sm={4} md={3} key={index}>
                            <Card
                              sx={{
                                p: 0.5,
                                position: "relative",
                                overflow: "hidden",
                                borderRadius: 1,
                              }}>
                              <img
                                src={URL.createObjectURL(image)}
                                alt={`preview-${index}`}
                                style={{
                                  width: "100%",
                                  height: "100px",
                                  objectFit: "cover",
                                  borderRadius: 4,
                                }}
                              />
                              <Button
                                size="small"
                                color="error"
                                onClick={() => removeImage(index)}
                                sx={{
                                  position: "absolute",
                                  top: 0,
                                  right: 0,
                                  minWidth: "auto",
                                  p: "2px",
                                  fontSize: { xs: "0.75rem", md: "0.875rem" },
                                }}>
                                ✕
                              </Button>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  )}
                </Box>
              )}

              {/* Step 4: Review */}
              {activeStep === 3 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Card sx={{ p: { xs: 1.5, md: 2 }, background: "#f5f5f5" }}>
                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Title:
                    </Typography>
                    <Typography
                      variant="body2"
                      mb={2}
                      sx={{
                        fontSize: { xs: "0.8rem", md: "0.875rem" },
                        wordBreak: "break-word",
                      }}>
                      {formData.title}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Description:
                    </Typography>
                    <Typography
                      variant="body2"
                      mb={2}
                      sx={{
                        fontSize: { xs: "0.8rem", md: "0.875rem" },
                        wordBreak: "break-word",
                      }}>
                      {formData.description}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Category:
                    </Typography>
                    <Chip
                      label={formData.category}
                      color="primary"
                      size="small"
                      sx={{ mb: 2, fontSize: { xs: "0.7rem", md: "0.8rem" } }}
                    />

                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Location:
                    </Typography>
                    <Typography
                      variant="body2"
                      mb={2}
                      sx={{
                        fontSize: { xs: "0.8rem", md: "0.875rem" },
                        wordBreak: "break-word",
                      }}>
                      {formData.location.address}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      mb={1}
                      sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}>
                      Images:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: { xs: "0.8rem", md: "0.875rem" } }}>
                      {formData.images.length} image(s) attached
                    </Typography>
                  </Card>

                  <Alert
                    severity="info"
                    sx={{ fontSize: { xs: "0.8rem", md: "0.875rem" } }}>
                    Review your report and click "Submit" to send it to the
                    community.
                  </Alert>
                </Box>
              )}
            </Box>

            {/* Navigation Buttons */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "space-between",
                mt: 4,
              }}>
              <Button
                onClick={handleBackStep}
                disabled={activeStep === 0}
                variant="outlined">
                Back
              </Button>

              {activeStep < steps.length - 1 ? (
                <Button
                  onClick={handleNextStep}
                  variant="contained"
                  sx={{ background: "#26a7e7" }}>
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  disabled={loading}
                  sx={{ background: "#26a7e7" }}>
                  {loading ? "Submitting..." : "Submit Report"}
                </Button>
              )}
            </Box>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
