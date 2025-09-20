export default function Default({setActivePage}) {

    // const handleActive = () => {
    //     setActivePage('CreateProject');
    // }

    return (
        <section className="h-full w-full flex flex-col items-center justify-center gap-y-4">
            <div className="w-14 h-14">
                <img className="w-full h-auto" src="no-projects.png" alt="" />
            </div>
            <h2>No Project Selected</h2>
            <p>Select a project or get started with a new one</p>
            <button onClick={() => setActivePage('CreateProject')} className="bg-gray-800 text-gray-300 px-3 py-1 rounded">Create new project</button>
        </section>
    );
} 