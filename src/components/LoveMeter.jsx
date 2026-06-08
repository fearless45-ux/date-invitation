export default function LoveMeter() {
    return (
        <div className="my-6">

            <h3 className="mb-2">
                Excitement Meter ❤️
            </h3>

            <div className="bg-gray-300 h-6 rounded-full">

                <div
                    className="bg-pink-500 h-6 rounded-full animate-pulse"
                    style={{ width: "100%" }}
                />

            </div>

        </div>
    )
}