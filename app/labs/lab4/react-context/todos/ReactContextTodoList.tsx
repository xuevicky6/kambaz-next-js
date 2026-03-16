"use client";
import { useTodos } from "./todosContext";
import { ListGroup, ListGroupItem, Button, FormControl } from "react-bootstrap";

export default function ReactContextTodoList() {
  const { todos, todo, addTodo, deleteTodo, updateTodo, setTodo } = useTodos();

  return (
    <div id="wd-react-context-todo-list">
      <h2>Todo List</h2>
      <ListGroup>
        <ListGroupItem>
          <FormControl
            value={todo.title}
            onChange={(e) => setTodo({ ...todo, title: e.target.value })}
          />
          <Button
            variant="warning"
            onClick={() => updateTodo(todo)}
            id="wd-update-todo-click"
          >
            Update
          </Button>
          <Button
            variant="success"
            onClick={() => addTodo(todo)}
            id="wd-add-todo-click"
          >
            Add
          </Button>
        </ListGroupItem>

        {todos.map((t) => (
          <ListGroupItem key={t.id}>
            {t.title}
            <Button
              variant="primary"
              onClick={() => setTodo(t)}
              id="wd-set-todo-click"
              className="float-end ms-2"
            >
              Edit
            </Button>
            <Button
              variant="danger"
              onClick={() => deleteTodo(t.id)}
              id="wd-delete-todo-click"
              className="float-end"
            >
              Delete
            </Button>
          </ListGroupItem>
        ))}
      </ListGroup>
      <hr />
    </div>
  );
}
