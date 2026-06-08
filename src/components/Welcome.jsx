import { motion } from "framer-motion"

export default function Welcome({ next }) {
    return (
        <div className="text-center">
            <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-3xl md:text-5xl font-bold mb-8"
            >
                Hey Beautiful ❤️
            </motion.h1>

            <p className="mb-8 text-base md:text-xl">
                I have something important to ask...
            </p>

            <button
                onClick={next}
                className="bg-pink-500 px-8 py-3 rounded-full text-white"
            >
                Ask Me 💌
            </button>
        </div>
    )
}