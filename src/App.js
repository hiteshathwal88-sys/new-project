
import './App.css';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div>
      <Navbar/>
      <div style={{padding:"20px"}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/students" element={<Students/>}/>
          <Route path="/add-student" element={<AddStudent/>}/>
          <Route path="/Profile" element={<Profile/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </div>
    </div>
  );
}

export default App;
