export default function Confirmation({
    date,
    place
}) {

    return (
        <div className="text-center">

            <h1 className="text-5xl mb-8">
                🎉 Date Confirmed 🎉
            </h1>

            <div className="
bg-white/20
backdrop-blur-md
border
border-white/30
text-white
p-8
rounded-3xl
max-w-md
mx-auto
">

                <h2 className="text-2xl mb-4">
                    Our Date Details ❤️
                </h2>

                <p>Date: {date}</p>

                <p>Place: {place}</p>

                <p className="mt-4">
                    Can't wait to see you 😊
                </p>

                <p className="mt-6 text-sm opacity-80">
                    Made with ❤️ and a little courage.
                </p>

            </div>

        </div>
    )
}