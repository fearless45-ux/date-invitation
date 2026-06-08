import { useState } from "react"

export default function Question({ yes }) {

    const [position, setPosition] = useState({
        x: 0,
        y: 0
    })

    const moveButton = () => {
        setPosition({
            x: Math.random() * 400 - 200,
            y: Math.random() * 200 - 100
        })
    }

    return (
        <div className="text-center relative">

            <h1 className="text-4xl mb-10">
                Would you go on a date with me? 🥺❤️
            </h1>

            <button
                onClick={yes}
                className="bg-green-500 text-white px-8 py-3 rounded-full mr-4"
            >
                YES ❤️
            </button>

            <button
                onMouseEnter={moveButton}
                style={{
                    transform: `translate(${position.x}px,${position.y}px)`
                }}
                className="bg-red-500 text-white px-8 py-3 rounded-full transition-all duration-300"
            >
                NO 😭
            </button>

        </div>
    )
}