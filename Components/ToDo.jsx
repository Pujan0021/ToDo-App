import React from "react";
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
  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  };
  console.log(tasks);
  return (
    <>
      <div className="w-auto text-center flex justify-center">
        <div className="md:w-200 mt-10 md:0">
          <h3 className=" md:text-5xl text-center text-3xl m-10 mt-20 md:m-20 md:p-5 bg-blue-400 rounded-xl text-white font-bold p-3">
            To<span className="">Do</span> App
          </h3>
          <div className="flex bg-white justify-between mx-20 gap-5 flex-wrap">
            <input
              className="md:text-2xl rounded-xl w border p-2 font-light"
              type="text"
              value={input}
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
                    md:w-70 w-40 text-center text-amber-50 md:p-2 p-1 md:text-2xl  border flex text-1xl justify-between px-5 md:px-10 cursor-pointer text-1xl"
                    key={index}
                    onClick={() => handleDelete(index)}
                  >
                    {task.toUpperCase()}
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
