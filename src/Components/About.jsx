import React from 'react'


function About() {
  return (
    <>
    <div className='text-center color pt-3 text-white '>
      <h4 className='m-0'>About Me</h4>
    </div>
      <div className=' text-white d-flex gap-1 justify-content-center align-items-center w-100% color p-5 '>
        <div className=' text-center w-50  rounded-3'>
          <img className='rounded-3' width={'390px'} src="work.png" alt="" />
        </div>
        <div className=' w-50 p-2'>
          <h3>I'm passionate</h3>
          <h2>MERN Stack Developer</h2>
          <p>As a developer in this domain, you oversee the entire software development lifecycle SDLC. Your day-to-day work involves:Designing and implementing complete web architectures from database to frontend.Building responsive, user-centric web applications.Creating RESTful APIs to connect your React frontend to your Node/Express backend.Managing code deployment and optimizing the performance of web apps.</p>

          <p>Experience : 1.6 Years</p>
          <p>Location : India</p>
          <p>E-mail : chavdashreepal@gmail.com</p>
          <p>Freelance : <span className='fw-bold text-success'>Available</span></p>

          <a href="https://wa.me/7862002335"><button className='px-3 py-1 border-1 rounded 2 bg-primary border-white '>Let's Talk</button></a>
         

        </div>
          
      </div>
    </>
  )
}

export default About