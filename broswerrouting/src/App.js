// import logo from './logo.svg';
import { Route, Routes } from 'react-router-dom';
import './App.css';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import College from './pages/College';
import Navbar from './components/Navbar';
// import Details from './pages/Details';
// import Department from './pages/Department';
// import Student from './pages/Student';
// import Login from './pages/Login';
import React, { Suspense } from 'react';

// Lazy Loading

let Home=React.lazy(()=>import("./pages/Home"));
let About=React.lazy(()=>import("./pages/About"));
let Login=React.lazy(()=>import("./pages/Login"));
let Details=React.lazy(()=>import("./pages/Details"));
let Department=React.lazy(()=>import("./pages/Department"));
let College=React.lazy(()=>import("./pages/College"));
let Contact=React.lazy(()=>import("./pages/Contact"));
let Student=React.lazy(()=>import("./pages/Student"));




function App() {
  return (
    <div className="App">
      <h1>This is My App Component</h1>
      {/* <Login/> */}
      <Navbar/>
      <Suspense fallback={<div>Please wait loading...</div>}>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        {/* Nesting of pages */}
        <Route path='/college' element={<College/>}>
          <Route path='details' element={<Details/>}/>
          <Route path='department' element={<Department/>}/>
          <Route path='student' element={<Student/>}/>
        </Route>
      </Routes>
      </Suspense>
    </div>
  );
}

export default App;
