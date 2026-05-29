import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import PackagesPage from "./pages/PackagesPage";
import PackageDetailPage from "./pages/PackageDetailPage";
import DestinationsPage from "./pages/DestinationsPage";
import BlogsPage from "./pages/BlogsPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import AboutPage from "./pages/AboutPage";
import EnquiryPage from "./pages/EnquiryPage";

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
      window.scrollTo(0, 0); // Scroll to top on page switch
    };

    window.addEventListener("popstate", handleLocationChange);
    
    // Intercept all local clicks to maintain single-page application feel
    const handleLinkClick = (e) => {
      const target = e.target.closest("a");
      if (target && target.href && target.host === window.location.host) {
        const url = new URL(target.href);
        // Skip default interception for external pages or mailto/tel
        if (url.protocol !== "http:" && url.protocol !== "https:") return;

        if (!e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && target.target !== "_blank") {
          e.preventDefault();
          window.history.pushState({}, "", url.pathname + url.search + url.hash);
          setPath(url.pathname);
          window.scrollTo(0, 0); // Scroll to top on navigation
        }
      }
    };

    document.addEventListener("click", handleLinkClick);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      document.removeEventListener("click", handleLinkClick);
    };
  }, []);

  // Simple path routing
  const renderRoute = () => {
    if (path === "/" || path === "") {
      return <HomePage />;
    }

    if (path === "/packages") {
      return <PackagesPage />;
    }

    // Match /packages/:id
    const packageDetailMatch = path.match(/^\/packages\/([^/]+)$/);
    if (packageDetailMatch) {
      return <PackageDetailPage packageId={packageDetailMatch[1]} />;
    }

    if (path === "/destinations") {
      return <DestinationsPage />;
    }

    if (path === "/blog") {
      return <BlogsPage />;
    }

    // Match /blog/:slug
    const blogDetailMatch = path.match(/^\/blog\/([^/]+)$/);
    if (blogDetailMatch) {
      return <BlogDetailPage slug={blogDetailMatch[1]} />;
    }

    if (path === "/about") {
      return <AboutPage />;
    }

    if (path === "/enquiry") {
      return <EnquiryPage />;
    }

    // Fallback/NotFound
    return <HomePage />;
  };

  return renderRoute();
}

export default App;