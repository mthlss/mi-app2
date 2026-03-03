import { useState } from 'react'
import './App.css'
import { motion, AnimatePresence } from 'framer-motion'
import  LoginPage from './LoginPage'

function App() {
  const [open, setOpen]=useState(false)

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-200'>
      <button 
      onClick={()=> setOpen(true)}
      className='px-6 py-3 bg-black text-white rounded-2xl shadow-lg hoover:bg-gray-800 transition'>
        Open Login
      </button>

      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{opacity:0}}
            animate={{opacity:1}}
            exit={{opacity:0}}
            className="fixed inset-0 bg-black flex items-center justify-center p-4">

            <div className='relative w-full max-w-md h-[90%]'>
              <button 
              className='absolute -top-8 right-0 text-white text-sm underline'
              onClick={()=> setOpen(false)}>
              X
              </button>
              <LoginPage/>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
  }
  export default App
