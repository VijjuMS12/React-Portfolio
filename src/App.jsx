import "./App.css";
import { projectList } from "./Data/projectList";
import ProjectPage from "./Components/Cards/Cards";
import Navbar from "./Components/Navbar/Navbar";
import HomePage from "./Pages/HomePage/HomePage";
import { Outlet } from "react-router-dom";


function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>

      </footer>

    </>
  );
}

export default App;
