import { useState, useEffect } from "react";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
    className="bg-purple-600"
      onClick={scrollToTop}
      style={{
        display: visible ? "block" : "none",
        color: "white",
        position: "fixed",
        bottom: "20px",
        right: "20px",
        fontSize: "18px",
        padding: "10px 15px",
        border: "none",
        borderRadius: "50%",
      }}
    >
      ⇧
    </button>
  );
}

export default ScrollToTop;
