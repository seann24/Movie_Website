import "./css/App.css";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import { Route, Routes } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";
import NavBar from "./components/navBar";
function App() {
  const movieNumber = 1;
  return (
      <MovieProvider>
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Favourites" element={<Favourites />} />
          </Routes>
        </main>
      </MovieProvider>
  );
}

export default App;
