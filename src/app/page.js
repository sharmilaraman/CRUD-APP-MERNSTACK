"use client"
import Link from "next/link";
import { motion } from "framer-motion";
export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col items-center justify-center">
        <motion.h1 initial={{ opacity: 0, y:20 }} animate={{ opacity: 1, y: 0 }}
          transition={{duration: 0.8, delay: 0.2}}
          className="text-5xl md:text-7xl font-bold mb-10">Build your CRUD</motion.h1 >
        <motion.div whileHover={{scale:1.1}} whileTap={{scale:0.95}}>
                  <Link href="/crud" className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 text-lg font-semibold hover:shadow-xl py-4 rounded-md">Start your CRUD Operation here🚀</Link>

        </motion.div>
      </div>
    </>
  );
}
