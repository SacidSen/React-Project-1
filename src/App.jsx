import Sidebar from "./Components/Sidebar";
import Default from "./Components/Default";
import CreateProject from "./Components/CreateProject";
import CreateTask from "./Components/CreateTask";
import { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState('Default'); 
  const [project, setProject] = useState({
    name: "",
    description: "",
    date: 0
  });
  return (
    <div className="h-full flex align-end">
      <Sidebar project={project} setActivePage={setActivePage} /> 
      {activePage === 'Default' && <Default setActivePage={setActivePage}/>}
      {activePage === 'CreateProject' && <CreateProject  handleActivePage={setActivePage} project={project} setProject={setProject}/>}
      {activePage === 'CreateTask' && <CreateTask project={project} handleActivePage={setActivePage}/>}
    </div>
  );
}

export default App;
