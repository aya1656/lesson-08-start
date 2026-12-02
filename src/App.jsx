import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import PlayPage from "./pages/PlayPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* ★1 診断ごとにURLが変わるように、path を書き換える */}
      <Route path="/play/:id" element={<PlayPage />} />
    </Routes>
  );
}

export default App;
