import { useState } from "react";
import { useEffect } from "react";
import Header from "../components/Header";
import MainSection from "../components/MainSection";
import { useDispatch, useSelector } from "react-redux";
import { createTodo, fetchTodos } from "../components/features/todoSlice";

const Home = () => {
  const [val, setVal] = useState("");
  const { todos } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const handleTodo = () => {
    if (!val.trim()) return;

    dispatch(createTodo({ title: val }));
    setVal("");
  };

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <>
      <Header />
      <div className="flex gap-2 max-w-md mx-auto my-4">
        <input
          value={val}
          type="text"
          placeholder="Enter task"
          onChange={(e) => setVal(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={() => handleTodo()}
          className="px-5 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Add
        </button>
      </div>
      <MainSection todo={todos} />
    </>
  );
};

export default Home;
