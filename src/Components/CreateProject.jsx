import { useState } from "react"

export default function CreateProject({ setActivePage, project, setProject }) {

    return (
        <section className="h-full flex flex-col items-center justify-center w-full">
            <form className="w-3/4">
                <div className="flex justify-end">
                    <button onClick={() => handleActivePage('Default')} className="px-4 py-2 cursor-pointer mr-2">Cancel</button>
                    <button type="submit" onClick={() => handleActivePage('Default')} className="bg-gray-900 text-white px-5 py-2 rounded">Save</button>
                </div>
                <div>
                    <h2 className="uppercase text-gray-800 font-semibold">Title</h2>
                    <input
                        onSubmit={(event) =>
                            setProject({ ...project, name: event.target.value })
                        }
                        required
                        className="border-b-2 bg-gray-300 w-full border-gray-600 rounded outline-none px-1"
                        type="text"
                    />
                </div>
                <div className="my-5">
                    <h2 className="uppercase text-gray-800 font-semibold">Description</h2>
                    <textarea onSubmit={(event) =>
                        setProject({ ...project, description: event.target.value })
                    } required className="border-b-2 bg-gray-300 w-full h-20 border-gray-600 rounded outline-none px-1" />
                </div>
                <div>
                    <h2 className="uppercase text-gray-800 font-semibold">due date</h2>
                    <input onSubmit={(event) =>
                        setProject({ ...project, date: event.target.value })
                    } required className="border-b-2 bg-gray-300 w-full border-gray-600 rounded outline-none px-1" type="date" />
                </div>
            </form>
        </section>
    )
}