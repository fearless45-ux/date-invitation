export default function FloatingHearts() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {[...Array(25)].map((_, i) => (
                <div
                    key={i}
                    className="absolute text-pink-400 animate-bounce"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    )
}