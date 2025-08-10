import React from 'react'
import {FaApple,FaSearch,FaShoppingBag} from "react-icons/fa"


const nav=[
  {
    name:"store"
  },
    {
    name:"ipad"
  },
    {
    name:"iphone"
  },
    {
    name:"iphone"
  },
    {
    name:"TV"
  },
    {
    name:"Entertainment"
  },
    {
    name:"Mac"
  },
  {
    icon:<FaSearch/>
  },
  {
    icon:<FaShoppingBag/>
  }
]
const Navbar = () => {
  return (
   <nav className='flex justify-center items-center space-x-8  border-b-2'>
    <p>
        <FaApple/>
    </p>
<ul className='flex gap-10   '>
    {/* <li><a href=""  className='hover:underline'>Store</a></li> */}
      {/* <li><a href="" className='hover:underline'>ipad</a></li>
        <li><a href="" className='hover:underline'>iphone</a></li>
          <li><a href="" className='hover:underline'>Mac</a></li>
            <li><a href="" className='hover:underline'>TV</a></li> */}
          
                
                
                   
               { nav.map((link,index)=>(

                      <li key={index}>
                        <a href="" className='hover:underline  items-center '>
                  {link.name} {link.icon}
                     </a></li>

                ))}
                
             


           
</ul>
   </nav>
  
  )
}

export default Navbar