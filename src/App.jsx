import { useState } from 'react'

function App() {
  const [items, setItems] =useState(["Pencil", "Pen", "Eraser"]);
  const [newItem, setNewItem] =useState("");

  const handleAddItem = () => {
    const trimmedItem = newItem.trim();

    if (trimmedItem === "") return;

    setItems([...items, trimmedItem]);
    setNewItem("");
  };

  const handleRemoveItem = (indexToRemove) => {
    const updatedItems = items.filter((_, index) => index !== indexToRemove);
    setItems(updatedItems);
  };

  return (
    <div style={{padding: "20px"}}>
      <h1>Dynamic List Rendering</h1>

      <input 
        type='text'
        placeholder='Enter Item'
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button onClick={handleAddItem}>Add</button>

      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              <button
              onClick={() => handleRemoveItem(index)}
              style={{marginLeft: "10px"}}
              >
              Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
