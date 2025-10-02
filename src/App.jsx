// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import QuestionPage from "./pages/QuestionPage";
import ExitPage from "./pages/ExitPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/questions" element={<QuestionPage />} />
        <Route path="/thank-you" element={<ExitPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
