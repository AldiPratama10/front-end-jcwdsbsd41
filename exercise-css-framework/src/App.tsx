import React, { useRef, useState } from "react";
import "./App.css";
import { PiMoonBold } from "react-icons/pi";
import { toast, ToastContainer } from "react-toastify";

function HomePage() {

  interface Activity{
    todo: string;
    location: string;
    date: string;
  }

  const inputTodo = useRef<HTMLInputElement>(null);
  const inputLocation = useRef<HTMLInputElement>(null);
  const inputDate = useRef<HTMLInputElement>(null);
  const [activity, setActivity] = useState<Activity[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) =>{
  event.preventDefault();
  const todo = inputTodo?.current?.value ?? '';
  const location = inputLocation?.current?.value ?? '';
  const date = inputDate?.current?.value ?? '';

  const isDuplicate = activity.some((item) => item.date === date && item.todo === todo);

    if (isDuplicate) {
      toast.error('Todo dan tanggal sudah ada.');
      return;
    }

  setActivity((prev) => [...prev, {todo, location, date}]);
  }

  return (
    <>
    <ToastContainer />
      <div className="relative">
        <div className="bg-[url(images/hero.png)] h-50 bg-center">
          <div className="bg-linear-to-t from-[#5596FF] to-[#AC2DEB] h-50 opacity-50"></div>
        </div>
        <div className="absolute top-12 px-6 w-full">
          <div className="flex items-center justify-between">
            <h1 className="text-[40px] tracking-widest font-bold text-white">
              TODO
            </h1>
            <PiMoonBold className="text-4xl text-white" />
          </div>

          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <form onSubmit={handleAddTodo} className="py-3.5 px-5 flex flex-col gap-3">
              <input
                ref={inputTodo}
                type="text"
                placeholder="Activity"
                className="input input-ghost focus:outline-none"
              />
              <input
                ref={inputLocation}
                type="text"
                placeholder="Location"
                className="input input-ghost focus:outline-none"
              />
              <input ref={inputDate} type="date" className="input focus:outline-none" />
              <button type="submit" className="btn">Add List</button>
            </form>
            
              
          </div>

          <ul className="list bg-base-100 rounded-box shadow-md w-81.75">
            {activity?.map((todo, index) => {
              return(
              <li key={index} className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <div>
                <p className="text-[12px]">{todo.todo}</p>
                <p className="text-[12px]">{todo.location} {todo.date}</p>
              </div>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>);
            })}

            

          {/* <ul className="list bg-base-100 rounded-box shadow-md w-81.75">
            {todos?.map((todo, index) => {
              return(
              <li key={index} className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">{todo}</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>);
            })} */}

            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide flex justify-between text-[12px]">
              <span>5 items left</span>
              <span>Clear Completed</span>
            </li>
          </ul>

          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-5">
            <div className="py-3.5 px-5 flex items-center gap-3 justify-around text-3 text-[#9495A5] text-bold">
              <button type="button" className="cursor-pointer focus:text-[#3A7CFD]">All</button>
              <button type="button" className="cursor-pointer focus:text-[#3A7CFD]">Active</button>
              <button type="button" className="cursor-pointer focus:text-[#3A7CFD]">Completed</button>
            </div>
          </div>

          <div className="flex items-center mt-6 px-17.5"><span className="opacity-50">Drag and drop to reorder</span></div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
