import React, { useState } from 'react';
import './App.css'; 

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState('');
  const [detail, setDetail] = useState('');

  const addItem = (e) => {
    e.preventDefault(); 

    if (!name || !price || !date) return; 

    const newItem = {
      id: Date.now(), 
      name,
      price: parseFloat(price), 
      date,
      detail,
      completed: false,
    };

    setItems([...items, newItem]);  
  
    setName('');
    setPrice('');
    setDate('');
    setDetail('');
  };
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id)); 
  };

  return (
    <div className="App">
      <h1> assignment 2</h1>
      <p>todo app</p>

      {/* Form Section */}
      <form onSubmit={addItem}>
        <input
          type="text"
          placeholder=" Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <textarea
          placeholder=" Detail"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />
        <button type="submit">Shop Now!</button>
      </form>

      {/* List Section */}
      <div className="item-list">
        {items.map((item) => (
          <div
            key={item.id}
            className={`item ${item.completed ? 'completed' : ''}`}
            style={{ textDecoration: item.completed ? 'line-through' : 'none' }}
          >
            <div>
              <h3>{item.name}</h3>
              <p>Price: ${item.price.toFixed(2)}</p>
              <p>Date: {item.date}</p>
              <p>Detail: {item.detail}</p>
            </div>
            <button>
             Completed
            </button>
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;