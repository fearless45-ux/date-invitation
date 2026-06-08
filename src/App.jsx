import { useState } from "react"
import Confetti from "react-confetti"

import Welcome from "./components/Welcome"
import Question from "./components/Question"
import DatePlanner from "./components/DatePlanner"
import Confirmation from "./components/Confirmation"
import FloatingHearts from "./components/FloatingHearts"

function App() {

  const [step, setStep] = useState(1)

  const [date, setDate] = useState("")
  const [place, setPlace] = useState("")

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-r
      from-pink-500
      via-purple-500
      to-red-500
      flex
      items-center
      justify-center
      text-white
      p-5
      "
    >

      <FloatingHearts />

      {step >= 3 && <Confetti />}

      {step === 1 &&
        <Welcome next={() => setStep(2)} />
      }

      {step === 2 &&
        <Question yes={() => setStep(3)} />
      }

      {step === 3 &&
        <DatePlanner
          selectedDate={date}
          setSelectedDate={setDate}
          selectedPlace={place}
          setSelectedPlace={setPlace}
          next={() => setStep(4)}
        />
      }

      {step === 4 &&
        <Confirmation
          date={date}
          place={place}
        />
      }

    </div>
  )
}

export default App