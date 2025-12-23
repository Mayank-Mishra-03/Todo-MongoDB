"use client"
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from 'axios';

export default function Home() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])

  const handleChange = (event) => {
    settodo(event.target.value)
  }

  const handleAdd = () => {
    axios.post('http://localhost:3000/todo/add', { task: todo })
      .then(response => {
        console.log(response)
        fetchTodos()
        settodo("")
      })
      .catch(err => console.log(err));
  }

  const fetchTodos = () => {
    axios.get('http://localhost:3000/todo/getTodos')
      .then((res) => {
        settodos(res.data.data); 
      })
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchTodos();
  }, [])

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/todo/delete/${id}`)
      .then(res => {
        console.log(res)
        fetchTodos()
      })
      .catch(err => console.log(err))
  }

  const handleEdit = (id) => {
    let t = todos.filter(elem => elem._id == id);
    settodo(t[0].task);
    handleDelete(id)
    handleAdd()
  }

  const handleCheckbox = (id, done) => {
    axios.patch(`http://localhost:3000/todo/edit/${id}`, {isCompleted: !done})
    .then(res => {
      console.log(res)
      fetchTodos()
    })
    .catch(err => console.log(err))
  }

  return (
    <>
      <header>
        <Link href="/">
          <div className="text-4xl font-semibold flex items-center justify-center bg-cyan-200 rounded-lg border-4 border-double m-2 p-3.5">Todo App</div>
        </Link>
      </header>
      <main>
        <div className="rounded-lg border-4 border-double m-2 p-6.5 bg-cyan-300">
          <div className="rounded-lg border-4 border-double bg-green-200 py-4 px-10 mb-1.5">
            <input
              type="text"
              value={todo}
              onChange={handleChange}
              placeholder="Enter task"
              className="rounded-sm border-2 outline-0 py-1 px-3 bg-amber-200 w-[85%]"
            />
            <button
              onClick={() => handleAdd()}
              disabled={todo.length < 3}
              className="rounded-sm border-2 outline-0 p-1 bg-amber-200 w-[14%] ml-0.5 font-medium hover:bg-amber-500 transition-all duration-100"
            >ADD</button>
          </div>

          <div className="rounded-lg border-4 border-double bg-green-200 py-4 px-10">
            <div className="text-2xl text-center font-medium underline">List of Todos</div>
            {todos.length == 0 && <div>No todos to display</div>}
            <div>
              {todos.map((item, pos) => {
                return (
                  <div key={item._id} className="flex gap-3 mb-1.5">
                    <input 
                    type="checkbox"
                    onClick={() => handleCheckbox(item._id, item.isCompleted)}
                    />
                    <div
                      className={`${item.isCompleted ? "line-through": ""} text-xl w-[85%]`}
                    >{pos + 1}. {item.task}</div>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="rounded-sm border-2 outline-0 py-1 px-4 bg-amber-200 font-medium hover:bg-amber-500 transition-all duration-100"
                    >DELETE</button>
                    <button 
                    onClick={() => handleEdit(item._id)}
                    className="rounded-sm border-2 outline-0 py-1 px-4 bg-amber-200 font-medium hover:bg-amber-500 transition-all duration-100">EDIT</button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
