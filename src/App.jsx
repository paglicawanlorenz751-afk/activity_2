import { useState } from 'react'
import './App.css'

function App()
 {// State for the text input box
const [inputValue, setInputValue] = useState("");

// State for the list of tasks (an array of strings)
const [tasks, setTasks] = useState ([]) ;
const addTask = () => {
if (inputValue.trim() === "") return; // Don't add empty tasks

// Add new task to the existing array
setTasks([ ... tasks, inputValue]) ;

// Clear the input box
setInputValue ("");

return (
<div className="app-container">
<h1>TaskMaster</h1>
{/* UI goes here */}
</div>

)

export default App
