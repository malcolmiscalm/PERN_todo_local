// import "./css/App.css";
import Favorites from "./pages/Favorites.jsx";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz/Quiz.jsx";

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";

// import { MovieProvider } from "./contexts/MovieContext";

function App() {
  return (
    <div>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/quiz" element={<Quiz />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
