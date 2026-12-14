import { BrowserRouter,Routes,Route } from "react-router-dom"
import useLocalStorage from "./hooks/useLocalStorage";
import Home from "./Components/Home.jsx"
import Nav from "./Components/Nav"
import About from "./Components/About.jsx"
import NameForm from "./Components/Nameform.jsx"
import RegisterForm from "./Components/RegistrationForm.jsx"
import UseStateExample from "./components/UseStateExample";
import UseEffectExample from "./components/UseEffectExample";
import UseRefExample from "./components/UseRefExample";
import UseContextExample from "./components/UseContextExample";
import UseReducerExample from "./components/UseReducerExample";
import UseMemoExample from "./components/UseMemoExample";
import UseCallbackExample from "./components/UseCallbackExample";

import "./App.css";

function App(){
  const [name, setName] = useLocalStorage("name", "");
  return(
    

    <>


    <BrowserRouter>
    <Nav />

    <Routes>

      <Route path="/" element={<Home />}/>
      <Route path="/About" element={<About />}/>
    </Routes>
    
    </BrowserRouter>


    <main className="container">
      <h1>React Hooks - 8 Simple Examples</h1>
      <p className="intro">
        Each example is kept in a separate JSX file. App.jsx imports and displays them.
      </p>

      <UseStateExample />
      <UseEffectExample />
      <UseRefExample />
      <UseContextExample />
      <UseReducerExample />
      <UseMemoExample />
      <UseCallbackExample />
  
    </main>





    <NameForm />


    <RegisterForm />

    


    
     <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter your name"
      />


      <h2>Hello {name || "Guest"}</h2>
    </div>

    
    
    </>
  )
}



export default App