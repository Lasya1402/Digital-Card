import { useState, useEffect } from "react";
import ProfileImage from "./components/ProfileImage";
import Info from "./components/Info";
import Buttons from "./components/Buttons";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [darkMode]);

  return (
    <div className="card">
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <ProfileImage />
      <Info />
      <Buttons />
      <Footer />
    </div>
  );
}

export default App;
