import React from 'react'
import one from "../assets/image/watch.jpg"
import two from "../assets/image/watch2.jpg"
import{FaApple}from "react-icons/fa"
import Three from "../assets/image/airpods.jpg"
import Four from "../assets/image/mobile.jpg"

const Hero2 = () => {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 '>
      {/* one */}
        <div className='mt-2 md:my-2 md:mx-2 h-auto bg-cover text-center text-white flex flex-col items-center justify-between gap-40 md:gap-72 py-12 lg:py-16' style={{backgroundImage:`url(${one})`,backgroundPosition:"center",backgroundSize:"cover" ,height:"500px"}}>

<div>
    <h1 className='text-white text-4xl font-bold py-2
    '>iPad Pro</h1>
    <p className='text-xl text-white py-2'>Unbelivable thin.Incredible powerful</p>
    <div>
      <button className='border  border-blue-600 bg-blue-600 px-3 py-2 text-white rounded-3xl '>Learn more</button> <button className='border  border-blue-600  text-blue-600 hover:text-white hover:bg-blue-600 px-4 py-2
       rounded-3xl ml-4'>Buy</button>
    </div>
</div>
{/* two */}
        </div>

        <div className='mt-2 md:my-2 md:mx-2 h-auto bg-cover text-center text-white flex flex-col item center justify-between gap-40
         md:gap-72 py-12 lg:py-16' 
        style={{backgroundImage:`url(${two})`, backgroundPosition:"center", backgroundSize:"cover",height:"500px"}}>

          <div className=' '>
            
            <h1 className='text-black text-3xl font-semibold md:text4xl md:font-bold '>WATCH</h1>
            <p className='text-black md:text-xl mt-2'>Stay connectd to your kids.Wherever they go.</p>
            <button className='text-white bg-blue-600 px-3 py-2 rounded-3xl mt-4 hover:bg-blue-700 '>Learn more</button>
          

          </div>

        </div>

        {/* Three */}
        <div className='mt-2 md:my-2  md:mx-2 h-auto bg-cover text-center text-white flex flex-col item center justify-between gap-40 md:gap-72 py-12 lg:py-16' style={{backgroundImage:`url(${Three})`,backgroundPosition:"center",backgroundSize:"cover" ,height:"600px"}}>
          <div className='mt-80'>
          <h1 className='text-3xl font-semibold md:text-4xl md:font-bold text-white'>AirPods 4</h1>
          <p className='text-white md:text-xl'>Iconic Now supersonic</p>
          <p className='text-white text-xl'>Avalable with Active Noise Cancellation.</p>
          <div className='mt-5 space-x-4'>
          <button className='text-white bg-blue-700 px-3
          py-2 rounded-3xl '>Learn more</button> <button className='text-blue-600 border border-blue-600 px-4 py-2 rounded-3xl  hover:text-white hover:bg-blue-600'>Buy</button>
          </div>
          </div>

        </div>
{/* Four */}
        <div  className='mt-2 md:my-2  md:mx-2 h-auto bg-cover text-center  flex flex-col item center justify-between gap-40 md:gap-72 py-12 lg:py-16'          style={{backgroundImage:`url(${Four})`, backgroundPosition:"cenetr",backgroundSize:"cover", height:"600px"}}>
          <div className='space-y-3 mt-7'>
          <h1 className='text-3xl font-bold md:text-4xl'>Trade In</h1>
          <p className='text-xl '>Upgrade and save.It's that easy</p>
          <button className='text-white bg-blue-600 px-3 py-2 rounded-3xl '>Get your estimate</button>
          </div>


        </div>


    </section>
  )
}

export default Hero2