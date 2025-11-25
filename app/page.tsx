"use client";
import React, { useEffect, useState } from "react";


type Todo = { id: string; text: string; done: boolean };


export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("todos");
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {
      console.warn("Failed to load todos", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (e) {
      console.warn("Failed to save todos", e);
    }
  }, [todos]);

  function addTodo(e?: React.FormEvent) {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTodos((prev) => [{ id: Date.now().toString(), text: t, done: false }, ...prev]);
    setText("");
  }

  function del(id: string) {
    setTodos((prev) => prev.filter((it) => it.id !== id));
  }

  return (
    <div className="w-[400px] mx-auto my-6 mt-[100px] p-6 border-3 hover:shadow-[0_0_30px_green] rounded-lg">
      <h1 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Todo List</h1>

      <form onSubmit={addTodo} className="flex gap-3 mb-4">
        <input className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-md bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-400" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a new todo..."/>
        <button className="px-3 py-2 border-1 border-red text-white rounded-md" type="submit">Add</button>
      </form>

      <ul className="divide-y divide-gray-100 dark:divide-gray-800">
        {todos.map((item) => (
          <li key={item.id} className="flex items-center justify-between py-3">
            <span className="text-gray-800 dark:text-gray-200">{item.text}</span>
            <button className="text-sm text-red-600 hover:shadow-[0_0_10px_red] px-2 py-1 rounded-md" onClick={() => del(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
