import "./App.css";
import { PiMoonBold } from "react-icons/pi";

function HomePage() {
  return (
    <>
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
            <div className="py-3.5 px-5 flex items-center gap-3">
              <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral"
              />
              <input
                type="text"
                placeholder="Create a new todo..."
                className="input input-ghost focus:outline-none"
              />
            </div>
          </div>

          <ul className="list bg-base-100 rounded-box shadow-md w-81.75">
            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">Complete online JavaScript course</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">Jog around the park 3x</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">10 minutes meditation</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">Read for 1 hour</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">Pick up groceries</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="list-row items-center">
              <label className=" px-1.5 flex items-center gap-3 cursor-pointer">
                <input
                type="checkbox"
                name="radio-3"
                className="radio radio-neutral peer"
              />
              <span className="text-[12px] peer-checked:line-through peer-checked:opacity-50">Complete Todo App on Frontend Mentor</span>
              </label>
              <button type="button" className="flex justify-end cursor-pointer"><img src="/images/cross.svg" alt="" className="size-3"/></button>
            </li>

            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide flex justify-between text-[12px]">
              <span>5 items left</span>
              <span>Clear Completed</span>
            </li>
          </ul>

          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-5">
            <div className="py-3.5 px-5 flex items-center gap-3 justify-around text-[14px] text-[#9495A5] text-bold">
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
