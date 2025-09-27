import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import History from './components/History';
import Tourism from './components/Tourism';
import About from './components/About';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/About' element={<About/>}/>
          <Route path='/History' element={<History/>}/>
          <Route path='/Tourism' element={<Tourism/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
