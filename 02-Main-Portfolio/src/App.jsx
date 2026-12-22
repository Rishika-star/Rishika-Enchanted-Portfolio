import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import CustomButton from "./components/CustomButton";

import "./App.css";

function App() {
  const name = "Rishika";
  const role = "Aspiring Software Developer";

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      
    </div>
  );
}
export default App;