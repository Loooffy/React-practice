import { useState } from 'react';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const handleAddTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const handleDeleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className='container'>
      <div className='input-container'>
        <input
          className='input'
          type="text"
          value={input}
          placeholder="Enter task"
          onChange={(e) => setInput(e.target.value)}
        />
        <button className='add-button' onClick={handleAddTask}>Add</button>
      </div>
      <ul className='list'>
        {tasks.map((task, index) => (
          <div className='item-container'>
            <li className='item' key={index}>{task}</li>
            <button className='delete-button' onClick={() => handleDeleteTask(index)}>D</button>
          </div>
        ))}
      </ul>
    </div>
  )
};
