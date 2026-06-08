import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'todo-react-list'

export default function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setTodos(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    setTodos(prev => [{ id: Date.now(), text: t, done: false }, ...prev])
    setText('')
  }

  function toggle(id) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function remove(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="app">
      <h1>Todo</h1>
      <form onSubmit={addTodo} className="todo-form">
        <input
          aria-label="New todo"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.map(t => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span className="text">{t.text}</span>
            </label>
            <button className="remove" onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>

      <div className="meta">
        <span>{todos.length} items</span>
        <button onClick={() => setTodos([])}>Clear</button>
      </div>
    </div>
  )
}
