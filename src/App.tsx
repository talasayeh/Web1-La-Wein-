import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/tala/Home";
import FindAPlace from "./pages/tala/FindAPlace";
import Results from "./pages/tala/Results";
import PlaceDetails from "./pages/yara/PlaceDetails";
import Explore from "./pages/yara/Explore";
import Cafes from "./pages/yara/Cafes";
import About from "./pages/sadeen/About";
import HistoricalSites from "./pages/sadeen/HistoricalSites";
import StudyAreas from "./pages/sadeen/StudyAreas";
import NatureSpots from "./pages/hala/NatureSpots";
import Restaurants from "./pages/hala/Restaurants";
import SavedPlaces from "./pages/hala/SavedPlaces";
import Login from "./pages/tala/Login";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find-a-place" element={<FindAPlace />} />
        <Route path="/results" element={<Results />} />
        <Route path="/place/:id" element={<PlaceDetails />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/cafes" element={<Cafes />} />
        <Route path="/about" element={<About />} />
        <Route path="/historical-sites" element={<HistoricalSites />} />
        <Route path="/study-areas" element={<StudyAreas />} />
        <Route path="/nature-spots" element={<NatureSpots />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/saved-places" element={<SavedPlaces />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
export default App;
