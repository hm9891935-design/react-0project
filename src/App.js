import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './Section/index';
import './App.css';
import Cotainer from './Components/Cotainer/Cotainer';
import Home from './Pages/Home/Home';
import Profile from './Pages/Profile/Profile';
import Browse from './Pages/Browse/Browse';
import Details from './Pages/Details/Details';
import Streams from './Pages/Streams/Streams';

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Cotainer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Browse" element={<Browse />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/Details" element={<Details />} />
            <Route path="/Streams" element={<Streams />} />
          </Routes>
        </Cotainer>
        <Footer />
      </Router>
    </div>
  );
}

export default App;