import { Navigate, Route, Routes } from "react-router-dom";
import { ScrollProvider } from "./context/ScrollProvider";
import { AppProvider } from "./context/AppProvider";
import { LightboxProvider } from "./context/LightboxProvider";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Catalogue from "./pages/Catalogue";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import NotFound from "./pages/NotFound";
import { services } from "./data/services";

export default function App() {
  return (
    <ScrollProvider>
      <AppProvider>
        <LightboxProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/services" element={<Services />} />
              {/* the old site's service URLs are kept: /consultation, /procurement, /installation, /support */}
              {services.map((s) => (
                <Route key={s.id} path={s.path} element={<ServiceDetail />} />
              ))}
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/catalogue" element={<Catalogue />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blogDetails/:id" element={<BlogDetails />} />
              {/* old URLs now point at sections of the home page */}
              <Route path="/aboutUs" element={<Navigate to="/#about" replace />} />
              <Route path="/contactUs" element={<Navigate to="/#contact" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </LightboxProvider>
      </AppProvider>
    </ScrollProvider>
  );
}
