import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { Suspense, lazy, useEffect, useState } from "react";
import axios from "axios";
import WardenDashboard from "./pages/warden/WardenDashboard";
import LandingPage from "./pages/LandingPage";
import CheckStatus from "./pages/student/CheckStatus";
import History from "./pages/student/History";
import AddParent from "./pages/student/AddParent";

import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, isVerified, userType, role }) {
  if (!isVerified) return <Navigate to="/" replace />;
  if (userType !== role) return <Navigate to="/" replace />;
  return children;
}

const WardenSignup = lazy(() => import("./pages/warden/WardenSignUp"));
const WardenSignIn = lazy(() => import("./pages/warden/WardenSignIn"));
const ParentSignIn = lazy(() => import("./pages/parent/ParentSignIn"));
const ParentSignUp = lazy(() => import("./pages/parent/ParentSignUp"));
const ParentDashboard = lazy(() => import("./pages/parent/ParentDashboard"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const StudentSignIn = lazy(() => import("./pages/student/StudentSignIn"));
const StudentSignUp = lazy(() => import("./pages/student/StudentSignUp"));
const StudentDashboard = lazy(() => import("./pages/student/StudentDashboard"));
const LeaveApplication = lazy(() => import("./pages/student/LeaveApplication"));

function App() {
  const [isVerified, setIsVerified] = useState(false);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true); // NEW loading state
  const token = localStorage.getItem("token");

  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
        try {
          const response = await axios.post(
            "http://localhost:3000/general",
            {},
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setIsVerified(true);
          setUserType(response.data.type);
        } catch (error) {
          console.error("User verification failed:", error);
          setIsVerified(false);
        }
      }
      setLoading(false); // Done loading whether token worked or not
    };

    verifyUser();
  }, [token]);

  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <Suspense fallback={<h1>Loading...</h1>}>
        {loading ? (
          <h1>Loading...</h1>
        ) : (
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/parent/signin" element={<ParentSignIn />} />
            <Route path="/parent/signup" element={<ParentSignUp />} />
            <Route path="/warden/signup" element={<WardenSignup />} />
            <Route path="/warden/signin" element={<WardenSignIn />} />
            <Route path="/student/signin" element={<StudentSignIn />} />
            <Route path="/student/signup" element={<StudentSignUp />} />

            {/* Protected Routes */}
            {/* {isVerified && userType === "student" && (
              <>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/leave" element={<LeaveApplication />} />
                <Route path="/student/status" element={<CheckStatus />} />
                <Route path="/student/history" element={<History />} />
                <Route path="/student/addparent" element={<AddParent />} />
              </>
            )} */}

            { true && (
              <>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/leave" element={<LeaveApplication />} />
                <Route path="/student/status" element={<CheckStatus />} />
                <Route path="/student/history" element={<History />} />
                <Route path="/student/addparent" element={<AddParent />} />
              </>
            )}


            {/* {isVerified && userType === "parent" && (
              <Route path="/parent/dashboard" element={<ParentDashboard />} />
            )} */}

            {true && (
              <Route path="/parent/dashboard" element={<ParentDashboard />} />
            )}

            {/* {isVerified && userType === "warden" && (
              <Route path="/warden/dashboard" element={<WardenDashboard />} />
            )} */}

            {true && (
              <Route path="/warden/dashboard" element={<WardenDashboard />} />
            )}

            {/* Catch-All Route */}
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        )}
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
