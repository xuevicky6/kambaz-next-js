"use client";

import Link from "next/link";
import { Provider } from "react-redux";
import store from "./store";

import ArrayStateVariable from "./ArrayStateVariable";
import BooleanStateVariables from "./BooleanStateVariables";
import ChildStateComponent from "./ChildStateComponent";
import ClickEvent from "./ClickEvent";
import Counter from "./Counter";
import DateStateVariable from "./DateStateVariable";
import ObjectStateVariable from "./ObjectStateVariable";
import ParentStateComponent from "./ParentStateComponent";
import PassingDataOnEvent from "./PassingDataOnEvent";
import PassingFunctions from "./PassingFunctions";
import StringStateVariables from "./StringStateVariables";
import HelloRedux from "./redux/hello";
import CounterRedux from "./redux/CounterRedux";
import AddRedux from "./redux/AddRedux";
import TodoList from "../lab4/redux/todos/TodoList";

export default function Lab4() {
  function sayHello() {
    alert("Hello");
  }

  return (
    <Provider store={store}>
      <div id="wd-lab4">
        <h2>Lab 4</h2>

        <PassingDataOnEvent />
        <ClickEvent />
        <PassingFunctions theFunction={sayHello} />
        <Counter />
        <BooleanStateVariables />
        <StringStateVariables />
        <DateStateVariable />
        <ObjectStateVariable />
        <ArrayStateVariable />
        <ParentStateComponent />
        <ChildStateComponent counter={1} setCounter={() => {}} />
        <hr />
        <h2>Redux Examples</h2>
        <Link href="./redux">Redux Examples</Link>
        <HelloRedux />
        <CounterRedux />
        <AddRedux />
        <TodoList />
        <Link href="./lab4/react-context">React Context Examples</Link>
        <hr />
        <Link href="./lab4/zustand">Zustand Examples</Link>
      </div>
    </Provider>
  );
}
