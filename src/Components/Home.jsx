import React from 'react'

function Home() {
  return (
    <>
    <div className='color vh-100 px-5 w-100 text-white d-flex justify-content-center gap-5 align-items-center'>

      <div className='bg-  w-50 p-5 '>
        <h4 className='pt-2'>Hi i'm</h4>
        <h1 className=' pt-1 fw-bold'>Shreepal Chavda</h1>
        <h4 className='mb-3'>MERN Stack Developer </h4>
        <p className='mb-5 '>MERN Stack Developers are tasked with overseeing the complete software development lifecycle. Their responsibilities include creating efficient, testable code to meet specific requirements and ensure operational effectiveness.</p>

        <div>
          <a href="/project">
          <button className=' m-lg-1 bg-primary border-0   rounded-2 '>View Projects</button></a>
         <a href="#"> 
         <button className='bg-primary border-0 rounded-2'>Download CV</button></a>
        </div>
      </div>

      <div className='bg- w-50 text-center'>
          <img  src="main.jpeg" width={'60%'} alt="" />
      </div>

    </div>
    </>
  )
}   

export default Home