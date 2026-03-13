import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/public/LandingPage";
import PricingPage from "./pages/public/PricingPage";
import LoginPage from "./pages/public/LoginPage";
import SignupPage from "./pages/public/SignupPage";
import TemplatesPage from "./pages/public/TemplatesPage";
import BlogsPage from "./pages/public/BlogsPage";
import BlogDetailPage from "./pages/public/BlogDetailPage";

import DashboardPage from "./pages/dashboard/DashboardPage";
import ResumesPage from "./pages/dashboard/ResumesPage";
import ResumeEditorPage from "./pages/dashboard/ResumeEditorPage";
import TemplatesDashboardPage from "./pages/dashboard/TemplatesDashboardPage";
import BlogsDashboardPage from "./pages/dashboard/BlogsDashboardPage";
import BlogDetailDashboardPage from "./pages/dashboard/BlogDetailDashboardPage";
import JobsDashboardPage from "./pages/dashboard/JobsDashboardPage";
import JobApplyPage from "./pages/dashboard/JobApplyPage";
import CoverLettersPage from "./pages/dashboard/CoverLettersPage";
import CoverLetterEditorPage from "./pages/dashboard/CoverLetterEditorPage";
import ToolsPage from "./pages/dashboard/ToolsPage";
import FeedbackPage from "./pages/dashboard/FeedbackPage";
import DashboardPricingPage from "./pages/dashboard/DashboardPricingPage";
import CartPage from "./pages/dashboard/CartPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import useAuthStore from "./store/authStore";
import useSubscriptionStore from "./store/subscriptionStore";

export default function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const fetchSubscription = useSubscriptionStore((state) => state.fetchSubscription);
const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);
useEffect(() => {
  initializeAuth();
}, [initializeAuth]);

useEffect(() => {
  if (isAuthenticated) {
    fetchSubscription();
  }
}, [isAuthenticated, fetchSubscription]);
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/blogs" element={<BlogsPage />} />
      <Route path="/blogs/:slug" element={<BlogDetailPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/resumes"
        element={
          <ProtectedRoute>
            <ResumesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/resumes/:id/edit"
        element={
          <ProtectedRoute>
            <ResumeEditorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/templates"
        element={
          <ProtectedRoute>
            <TemplatesDashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/blogs"
        element={
          <ProtectedRoute>
            <BlogsDashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/blogs/:slug"
        element={
          <ProtectedRoute>
            <BlogDetailDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/jobs"
        element={
          <ProtectedRoute>
            <JobsDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/jobs/:id/apply"
        element={
          <ProtectedRoute>
            <JobApplyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/cover-letters"
        element={
          <ProtectedRoute>
            <CoverLettersPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/cover-letters/:id/edit"
        element={
          <ProtectedRoute>
            <CoverLetterEditorPage />
          </ProtectedRoute>
        }
      />
<Route
  path="/dashboard/tools"
  element={
    <ProtectedRoute>
      <ToolsPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard/feedback"
  element={
    <ProtectedRoute>
      <FeedbackPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/pricing"
  element={
    <ProtectedRoute>
      <DashboardPricingPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/cart"
  element={
    <ProtectedRoute>
      <CartPage />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}