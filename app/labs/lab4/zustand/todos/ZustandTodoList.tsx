"use client";
import { useTodoStore } from "./useTodoStore";
import { ListGroup, ListGroupItem, Button, FormControl } from "react-bootstrap";

export default function ZustandTodoList() {
  const { todos, todo, setTodo, addTodo, deleteTodo, updateTodo } =
    useTodoStore((state) => state);

  return (
    <div id="wd-zustand-todo-list">
      <h2>Todo List</h2>
      <ListGroup>
        <ListGroupItem>
          <FormControl
            value={todo.title}
            onChange={(e) => setTodo({ ...todo, title: e.target.value })}
          />
          <Button
            variant="warning"
            onClick={updateTodo}
            id="wd-update-todo-click"
          >
            Update
          </Button>
          <Button variant="success" onClick={addTodo} id="wd-add-todo-click">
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
