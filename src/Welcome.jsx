
import { BrowserRouter,Routes, Route } from 'react-router-dom'
// import HandleClick from "./Components/HandleClick.jsx";
// import NameForm from "./Components/Nameform.jsx";
// import Skills from "./Components/Skills.jsx";
// import Student from "./Components/Student.jsx";
import Nav from "./Components/Nav.jsx";
import Home from './Components/Home.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';
// import "./index.css"
function Welcome() {

    return(
       <>

{/* //        <HandleClick />
//        <NameForm />
//        <Skills />
//        <Student /> */}
       <BrowserRouter>
       <Nav />

       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
       </Routes>
       
       
       </BrowserRouter>
       
        </>

 );
}


export default Welcome;