import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/Login.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import CreateSociety from "./pages/CreateSociety.jsx";
import JoinSociety from "./pages/JoinSociety.jsx";
import SocietyDetails from "./pages/SocietyDetails.jsx";
import UpdateProfilePhoto from "./pages/UpdateProfilePhoto.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";
import Societies from "./pages/societies.jsx";
import ReportIssue from "./pages/ReportIssue.jsx";
import AdminIssues from "./pages/AdminIssues.jsx";
import ShareResources from "./pages/ShareResources.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/societies" element={<Societies />} />
      <Route path="/share-resources" element={<ShareResources />} />
      {/* Only for admin */}
      <Route
        path="/society/create"
        element={
          <RequireAdmin>
            <CreateSociety />
          </RequireAdmin>
        }
      />
      <Route
        path="/admin/issues"
        element={
          <RequireAdmin>
            <AdminIssues />
          </RequireAdmin>
        }
      />
      {/* All users can join */}
      <Route path="/society/join" element={<JoinSociety />} />
      {/* Details: code shown only for admin inside SocietyDetails code logic */}
      <Route path="/society/:id" element={<SocietyDetails />} />
      {/* Profile update: also possible admin-only */}
      <Route
        path="/society/:id/profile"
        element={
          <RequireAdmin>
            <UpdateProfilePhoto />
          </RequireAdmin>
        }
      />
      {/* Report issue: only for citizens and moderators */}
      <Route path="/issue/report" element={<ReportIssue />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default App;
