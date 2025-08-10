import React from "react";

import {BrowserRouter as Router,Routes,Route} from'react-router-dom';
 import Contact from "./contact";
 import Courses from "./Courses";
 import Hostel from "./Hostel";
 import Jobs from "./Jobs";
 import Scholarship from "./Scholarship";
 import Discounts from "./Discounts";
 import Dormotory from "./Dormotory";
 import Home from './Home'
 import ChatBot from "./ChatBot";
function App(){
   return(
    <div>
        <Router>
            <Routes>
                <Route path="/"  element={<Home/>}/>
                <Route path="/contact" element={<Contact/>}/>
                <Route path="/courses" element={<Courses/>}/>
                <Route path="/hostel" element={<Hostel/>}/>
                <Route path= "/jobs" element={<Jobs/> } />
                <Route path="/scholarship"element={<Scholarship/>}/>
                <Route path="/discounts"element={<Discounts/>}/>
                <Route path="/dormotory" element={<Dormotory/>}/>
                <Route path="/Chat"element={<ChatBot/>}/>
            </Routes>
        </Router>
    </div>
   )
}

export default App

