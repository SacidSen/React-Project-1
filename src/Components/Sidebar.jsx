import { useState } from "react";

export default function Sidebar({setActivePage, project}) {
    const [projects, setProjects] = useState();
    return (
        <nav className="bg-black self-end h-[95%] text-white p-8 w-[20rem] rounded-tr-xl">
            <h1 className="text-2xl font-semibold uppercase">Your Projekts</h1>
            <button onClick={() => setActivePage('CreateProject')} className="color-white mt-5 bg-gray-800 text-gray-300 flex text-sm items-center p-2 rounded">
                <svg className="mr-1" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add Projects
            </button>
            <ul className="mt-8">
                <li onClick={() => setActivePage('CreateTask')} className="cursor-pointer first-letter:uppercase hover:bg-gray-800 px-2">{project.name}</li>
            </ul>
        </nav>
    )
}