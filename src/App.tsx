import { useState } from "react"

type Todo ={
  text:string;
  id:number;
  done:boolean;
}


function App() {

  const[input, setInput] = useState<string>("");
  const[todos, setTodos] = useState<Todo[]>([]);

//追加する前にデータを整理
  const addTodo = () => {
    if (input === ""){
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      text:input,
      done: false,
    }

    setTodos([...todos, newTodo])
    setInput("");
  }
//データの読み込みとチェックの判断のロジック
  const toogleTodo = (id: number) => {
    const updateTodos = todos.map((todo) =>
      todo.id === id ? {...todo, done: !todo.done} : todo
    )
    setTodos(updateTodos);
  }
//データの削除のロジック
  const removeTodo = (id: number) => {
    const updateTodos = todos.filter(
      (todo) => todo.id !== id
    )
    setTodos(updateTodos);
  }



  return (
    <div>App</div>
  )
}

export default App