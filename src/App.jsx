import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/NAVBAR/Navbar';
import About from './components/PAGES/About';
import Tracking from './components/PAGES/Tracking';
import Services from './components/PAGES/Services';
import Contact from './components/PAGES/Contact';
import Home from './components/PAGES/Home';
import Login from './components/AUTH/Login';
// import './App.css'

function App () {
  return (
   <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/tracking" element={<Tracking/>}/>
          <Route path="/contact" element={<Contact/>}/>  
          <Route path="/login" element={<Login/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App;






