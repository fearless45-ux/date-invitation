export default function Confirmation({
    date,
    place
}) {

    return (
        <div className="text-center">

            <h1 className="text-5xl mb-8">
                🎉 Date Confirmed 🎉
            </h1>

            <div className="bg-white text-black p-8 rounded-xl">

                <h2 className="text-2xl mb-4">
                    Our Date Details ❤️
                </h2>

                <p>Date: {date}</p>

                <p>Place: {place}</p>

                <p className="mt-4">
                    Can't wait to see you 😊
                </p>

            </div>

        </div>
    )
}