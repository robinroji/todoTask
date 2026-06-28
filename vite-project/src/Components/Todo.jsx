import React from 'react'
import { useState } from 'react'

const Todo = () => {

    const [tasks,setTask] = useState(['go to gym','eat breakfast'])
    const [newTask,setNewTask]= useState('')

    function handleEvent (e){
        setNewTask(e.target.value)
    }

    function addTask(){
        setTask(n=>[...n,newTask])
    }
    function deleteTask(index){
    const unDeletedTasks = tasks.filter((task,i)=>i!==index)
    console.log(unDeletedTasks)
    setTask(unDeletedTasks)
}
 return (
  <div className="min-h-screen flex justify-center items-center bg-gray-100">
    <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow">

      <h1 className="text-2xl font-semibold text-center mb-6">
        Todo List
      </h1>

      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={handleEvent}
          className="flex-1 border rounded-md px-3 py-2 outline-none focus:border-black"
        />

        <button
          onClick={addTask}
          className="px-4 py-2 border rounded-md hover:bg-gray-100"
        >
          Add
        </button>
      </div>

     
      <ol className="space-y-3">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex justify-between items-center border-b pb-2"
          >
            <span>{task}</span>

            <div className="flex gap-2">
             
              <button className="text-red-600 hover:underline  " onClick={()=>deleteTask(index)} >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>

    </div>
  </div>
);
}

export default Todo
