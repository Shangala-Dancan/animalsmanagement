import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Login from './Login';
import Register from './Register';

function App() {
  return (
   <>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Dashboard/>}/>
    <Route path='login' element={<Login/>}/>
    <Route path='register' element={<Register/>}/>
   </Routes>

   </>
  );
}

export default App;
