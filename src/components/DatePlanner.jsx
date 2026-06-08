import places from "../data/places"
import LoveMeter from "./LoveMeter"

export default function DatePlanner({
    selectedPlace,
    setSelectedPlace,
    selectedDate,
    setSelectedDate,
    next
}) {

    return (
        <div className="max-w-4xl">

            <h1 className="text-4xl text-center mb-6">
                Yayyyyy ❤️
            </h1>

            <LoveMeter />

            <div className="mb-6">
                <label className="block mb-2">
                    Select Date
                </label>

                <input
                    type="date"
                    min="2026-06-17"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="p-3 rounded text-black"
                />
            </div>

            <h2 className="mb-4 text-xl">
                Pick A Place
            </h2>

            <div className="
grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-3
gap-4
">

                {places.map(place => (
                    <div
                        key={place.id}
                        onClick={() => setSelectedPlace(place.name)}
                        className={`p-4 rounded-xl cursor-pointer
            ${selectedPlace === place.name
                                ? "bg-pink-500"
                                : "bg-white/20 backdrop-blur-md text-white border border-white/30"
                            }`}
                    >
                        <h3>{place.name}</h3>
                        <p>{place.desc}</p>
                    </div>
                ))}

            </div>

            <button
                onClick={next}
                className="mt-8 bg-pink-500 px-8 py-3 rounded-full"
            >
                Confirm ❤️
            </button>

        </div >
    )
}