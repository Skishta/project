import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import { SignInPage } from './pages/SignIn';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { ServiceCatalog } from './pages/ServiceCatalog';
import { SubmitRequest } from './pages/SubmitRequest';
import { MyRequests, RequestDetail } from './pages/MyRequests';
import { Approvals } from './pages/Approvals';
import { Workforce } from './pages/Workforce';
import { Reports } from './pages/Reports';
import { NotificationsPage } from './pages/NotificationsPage';
import { AuditLog } from './pages/AuditLog';
import { UserAccess } from './pages/UserAccess';
import { ServiceConfig } from './pages/ServiceConfig';
import { Profile } from './pages/Profile';
import { Blueprint } from './pages/Blueprint';
import { Guard } from './components/Guard';

function ProtectedRoutes() {
  const { session } = useApp();
  if (!session) return <Navigate to="/" replace />;
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="services" element={<Guard cap="hr_services"><ServiceCatalog /></Guard>} />
        <Route path="services/submit/:serviceId" element={<Guard cap="hr_services"><SubmitRequest /></Guard>} />
        <Route path="my-requests" element={<Guard cap="my_requests"><MyRequests /></Guard>} />
        <Route path="my-requests/:requestId" element={<Guard cap="my_requests"><RequestDetail /></Guard>} />
        <Route path="approvals" element={<Guard cap="approvals"><Approvals /></Guard>} />
        <Route path="approvals/:requestId" element={<Guard cap="approvals"><Approvals /></Guard>} />
        <Route path="workforce" element={<Guard cap="workforce"><Workforce /></Guard>} />
        <Route path="reports" element={<Guard cap="reports"><Reports /></Guard>} />
        <Route path="notifications" element={<Guard cap="notifications"><NotificationsPage /></Guard>} />
        <Route path="audit" element={<Guard cap="audit"><AuditLog /></Guard>} />
        <Route path="user-access" element={<Guard cap="user_access"><UserAccess /></Guard>} />
        <Route path="service-config" element={<Guard cap="service_config"><ServiceConfig /></Guard>} />
        <Route path="profile" element={<Guard cap="profile"><Profile /></Guard>} />
        <Route path="blueprint" element={<Guard cap="blueprint"><Blueprint /></Guard>} />
      </Route>
    </Routes>
  );
}

function AppRoutes() {
  const { session, pendingAuth } = useApp();
  if (pendingAuth) {
    return <SignInPage />;
  }
  if (!session) {
    return <SignInPage />;
  }
  return (
    <Routes>
      <Route path="/" element={<SignInPage />} />
      <Route path="/app/*" element={<ProtectedRoutes />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
