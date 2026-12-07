import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Home from "./site/Home.jsx";
import BlogPage from "./site/blog/BlogPage.jsx";
import PostPage from "./site/blog/PostPage.jsx";
import "./site/styles/site.scss";
import "./site/styles/blog.scss";

/** New pages start at the top (links with a #hash handle their own scrolling). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/posts" element={<BlogPage />} />
        <Route path="/posts/:slug" element={<PostPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
