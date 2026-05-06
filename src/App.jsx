import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Abouts from "./Pages/Abouts";
import Projects from './Pages/Projects';
import Contacts from './Pages/Contacts';
import './App.css';
import './index.css';


function App() {
  return (
    <BrowserRouter>

      {/* Yeh har page par same rahega */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Abouts />} />
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/contact' element={<Contacts/>}/>
      </Routes>

      {/* Yeh bhi har page par same rahega */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;
