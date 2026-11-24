// import "./css/App.css";
import Favorites from "./pages/Favorites.jsx";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz/Quiz.jsx";

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";

import { QuizProvider } from "../src/contexts/QuizContext.jsx";

function App() {
  return (
    <div>
      <QuizProvider>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>
      </QuizProvider>
    </div>
  );
}

export default App;
