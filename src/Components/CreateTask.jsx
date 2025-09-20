export default function CreateTask({setActivePage}) {
    return(
        <section className="px-20 flex flex-col items-center justify-center w-full">
            <div className="w-full">
                <div className="flex flex-col gap-y-5">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-semibold text-gray-700">Header</h1>
                        <button className="text-red-900 font-semibold">Delete</button>
                    </div>
                    <time className="text-gray-500" datetime="01.01.2000">01.01.2000</time>
                    <p>Learn React from the group up.</p>
                    <p>Start with the basics, finish with advanced knowledge.</p>
                    <span className="w-full h-0.5 bg-gray-300 rounded"></span>
                </div>     
                <h2 className="text-2xl font-bold my-3">Tasks</h2>
                <div>
                    <input className="outline-none bg-gray-200 w-1/4 mr-4 px-2 py-1 rounded" type="text" />
                    <button>Add Task</button>    
                </div>       
                {/* tasks */}
                <ul className="bg-gray-200 py-5 mt-10 rounded">
                    <li className="flex justify-between p-2">
                        <p>Task 1..</p>
                        <button className="text-red-900 font-semibold">Clear</button>
                    </li>
                    <li className="flex justify-between p-2">
                        <p>Task 1..</p>
                        <button className="text-red-900 font-semibold">Clear</button>
                    </li>
                    <li className="flex justify-between p-2">
                        <p>Task 1..</p>
                        <button className="text-red-900 font-semibold">Clear</button>
                    </li>
                </ul>
            </div>
        </section>
    )
}