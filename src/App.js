import react,{useState} from 'react'
import './App.css'

function App() {
  const[task,setTask]=useState("");
  const[list,setList]=useState([]);
   

  const addTask=()=>{
    if (task.trim() ==="") return ;
    setList([...list,task]);
    setTask("");

  }

  const deleteTask=(index)=>{
  const newList= list.filter((_,i)=> i!==index)
  setList(newList);

  }

  return (
    <div className="App">
      <h1> Todo App</h1>
      Tasks: <input type="text" placeholder="Enter your task here" value={task}  
      onChange={(e)=> setTask(e.target.value) }
      /> <hr></hr>
      <button onClick={addTask} >Add Task Here</button>

      <ul>
        { list.length===0 ? (
          <p>No Task added here</p>
        ):(
          list.map((item,index)=>(
            <li key={index}> {item}
            <button onClick={()=> deleteTask(index)}>❌</button><br />
            </li>
          ))
        )
        }
      </ul>
    </div>
  );
}

export default App;
