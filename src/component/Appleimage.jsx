import React from 'react'
import one from "../assets/image/iphone.jpg"

const Appleimage = () => {
  return (
    <section className='mt-7 p-2'>
       
<div className='mt-4 bg-cover bg-center ' style={{
    backgroundImage:`url(${one})`,width:"100%",height:"500px"
}}>
     <div className='mt-4 space-y-4 py-3'>
            <h1 className='text-5xl font-bold '>iPhone</h1>
            <p  className='font-medium text-xl'>Meet the iPhone 16 family</p>
            <button className='border border-spacing-2 px-3 py-2 rounded-3xl text-white bg-blue-500 mr-3'>Learn more</button> <button className='text-blue-600 bg-white border border-collapse px-3 py-2 rounded-3xl hover:text-white hover:bg-blue-600'>Shop iPhone</button>
            <p className='text-xl font-medium  text-blue-500'>Built for   <span className='text text-blue-700'> Apple </span> <span className='text-red-700'>Intelligence</span> </p>
        </div>
    

</div>
    </section>
  )
}

export default Appleimage