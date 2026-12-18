import { useState } from "react"

export default function StatePage() {
    const [counter, setCounter] = useState<number>(0)

    const addC

  return (
    <>
        <h1>{counter}</h1>
        <button className="btn bg-green-500 text-white">Add</button>
    </>
  )
}
