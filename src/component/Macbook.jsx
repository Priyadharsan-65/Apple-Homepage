// import React from 'react'
// import two from "../assets/image/macbook.jpg"

// const Macbook = () => {
//   return (
// <section  className=''>
//     <div className='text-center'>
//     <img className=' mt-3 bg-cover bg-center'  style={{
//         backgroundImage:`url(${two})`, width:"100%",height:"500px"
//     }} src={two} alt="" />
//     <div className='space-y-2'>
//     <h1 className='text-3xl font-bold'>Mac Book Air</h1>
//     <p className='text-2xl'>Shy Blue Color</p>
//     <p   className='text-2xl'>Shy high performance with M4.</p>
//     <button className='border px-3 py-2 rounded-lg bg-blue-800 text-white hover:bg-blue-500'> Learn more</button> <button className='ml-3 border border-blue-600 rounded-lg py-2 px-6 text-blue-600 hover:text-white hover:bg-blue-800 '> Buy</button>
//     </div>
// <p className='text-blue-600 mt-4  text-xl' >Buld for <span className='text-orange-300'>Apple</span> <span className='text-red-600'>Intellegence</span></p>
// </div>
// </section>
//   )
// }

// export default Macbook



import React from 'react'
import two from "../assets/image/macbook.jpg"

const Macbook = () => {
    return (
        <section>
            <div style={{ backgroundImage: `url(${two})`, backgroundSize: "cover", backgroundPosition: "center", width: "100%", height: "500px" }}>

                <div className='py-4 space-y-4'>
                    <h1 className='font-bold text-3xl '>MacBook Air</h1>
                    <p  className='text-xl '>sky blue colour
                        <p>Sky high perfomance with M4</p>
                    </p>
                    <div className='mt-3'>
                        <button className='text-white bg-blue-700 px-3 py-2 rounded-3xl hover:bg-blue-500'>Learn more</button><button className= ' border border-blue-500 px-3 py-2 text-blue-500 hover:text-white hover:bg-blue-600  ml-4 rounded-3xl'>Buy</button>
                    </div>
                    <div className='py-64'>
                    <p className='text-blue-400'>Built for<span className='text-orange-400' >Apple</span> <span className='text-red-500'>Intelligence</span></p>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Macbook