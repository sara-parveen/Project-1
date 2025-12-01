import React, { useState } from "react";

const sampleCards = [
  { id: 1, title: "Profile Card", description: "A simple profile card component showing props & composition." },
  { id: 2, title: "Todo Card", description: "A small todo list demonstrating state, add & remove actions." },
  { id: 3, title: "Counter Card", description: "Counter component that manages its own local state." },
];

function Header({ title, subtitle }) {
  return (
    <header>
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

function CounterCard({ start = 0 }) {
  const [count, setCount] = useState(start);
  return (
    <Card title={`Counter: ${count}`}>
      <div className="btn-row">
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
        <button onClick={() => setCount(start)}>reset</button>
      </div>
    </Card>
  );
}

function TodoCard() {
  const [items, setItems] = useState(["Learn React components", "Build small projects"]);
  const [text, setText] = useState("");

  function addItem() {
    if (!text.trim()) return;
    setItems((prev) => [text.trim(), ...prev]);
    setText("");
  }

  function removeItem(index) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <Card title="Todo List">
      <div>
        <div className="input-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add new todo"
          />
          <button onClick={addItem}>Add</button>
        </div>

        <ul>
          {items.map((it, idx) => (
            <li key={idx}>
              <span>{it}</span>
              <button onClick={() => removeItem(idx)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export default function App() {
  const [cards] = useState(sampleCards);

  return (
    <div>
      <Header title="REACT_TASK_01" subtitle="Component-based React app using JSX, props & state" />

      <div className="layout">
        <div className="left">
          <Card title="Overview">
            <p>This app demonstrates JSX, functional components, props, and state.</p>
          </Card>

          <TodoCard />
        </div>

        <div className="right">
          <CounterCard start={5} />

          <Card title="Sample Items">
            <ul>
              {cards.map((c) => (
                <li key={c.id}>{c.title} - {c.description}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
