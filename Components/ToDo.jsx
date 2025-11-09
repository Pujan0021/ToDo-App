import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUp,
  faArrowDown,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import { useState } from "react";
const ToDo = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  const handleDownKey = (e) => {
    if (input.trim() !== "") {
      if (e.key == "Enter") {
        setTasks([...tasks, input]);
        setInput("");
      }
    }
  };

  const handleUpArrow = (index) => {
    if (index === 0) return;
    const updated = [...tasks];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    setTasks(updated);
  };
  const handleDownArrow = (index) => {
    if (index === tasks.length - 1) return;
    const updated = [...tasks];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    setTasks(updated);
  };

  const handleDelete = (index) => {
    const filteredTasks = tasks.filter((_, i) => i !== index);
    setTasks(filteredTasks);
  };
  console.log(tasks);
  return (
    <>
      <div className="overflow-hidden text-center flex justify-center">
        <div className="md:w-200 mt-10 md:0">
          <h3 className=" md:text-5xl text-center text-3xl m-10 mt-20 md:m-20 md:p-5 bg-blue-400 rounded-xl text-white font-bold p-3">
            To<span className="">Do</span> App
          </h3>
          <div className="flex bg-white justify-between mx-20 gap-5 flex-wrap">
            <input
              className="md:text-2xl rounded-xl w border p-2 font-light"
              type="text"
              value={input}
              onKeyDown={handleDownKey}
              onChange={(e) => {
                setInput(e.target.value);
              }}
            />
            <button
              className="font-bold text-white bg-green-500 text-2xl p-1 md:w-30 rounded-xl cursor-pointer w-20"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>
          <div className=" m-20 rounded-2xl ">
            <ul className=" w-auto text-left border-red">
              {tasks.map((task, index) => {
                return (
                  <li
                    className="bg-cyan-900 md:mt-5 mt-2 rounded-xl
                    md:w-100 w-60 text-center text-amber-50 md:p-2 p-1 md:text-2xl  border flex text-1xl justify-between px-5 md:px-10  text-1xl"
                    key={index}
                  >
                    <span>{task.toUpperCase()}</span>
                    <span className="flex gap-2">
                      {" "}
                      <button onClick={() => handleUpArrow(index)}>
                        <FontAwesomeIcon
                          icon={faArrowUp}
                          className="text-shadow-cyan-50-500 text-2xl cursor-pointer"
                        />
                      </button>
                      <button onClick={() => handleDownArrow(index)}>
                        <FontAwesomeIcon
                          icon={faArrowDown}
                          className="text-shadow-cyan-50-500 text-2xl cursor-pointer"
                        />
                      </button>
                      <button onClick={() => handleDelete(index)}>
                        <FontAwesomeIcon
                          icon={faTrash}
                          className="text-red-500 cursor-pointer text-2xl"
                        />
                      </button>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default ToDo;
