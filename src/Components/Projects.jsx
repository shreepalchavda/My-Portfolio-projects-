import React from "react";

function Projects() {
  return (
    <>
      <div className="color ">
        <div className="text-center pt-3 text-white ">
          <h6 className="m-0 mb-lg-2">My work</h6>
          <h2 className="m-0 fw-bold">Projects</h2>
        </div>

        <div className="color d-flex gap-4 justify-content-between align-items-center w-100 p-5">


        <div className="bg-secondary w-50  rounded-3 p-2">
            <img className=" p-1 w-100 rounded-5" src="image.png" alt="" />
            <div className="p-lg-3">
              <h5 className="">Gym Website</h5>
              <p>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </p>

              <button className='me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0  '>React</button>
              <button className=' me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 '>Node</button>
              <button className=' me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 mb-lg-4'>Talwind</button><br />

               <a className="text-white text-decoration-none " href="https://github.com/shreepalchavda/My-Portfolio-projects-">Click to view Project</a>

            </div>
          </div>

          <div className="bg-secondary w-50 rounded-3 p-2">
            <img className=" p-1 w-100 rounded-4 " src="apexa.png" alt="" />
            <div  className="p-lg-3">
              <h5 className="">Apexa tours and travels</h5>
              <p className="">
                Som quick example text to build on the card title and make up
                the bulk of the card's content.
              </p>

              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 ">React</button>
              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 ">Node</button>
              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 mb-lg-4 ">Talwind</button><br />

               <a className="text-white text-decoration-none " href="https://apexatoursandtravels.com/">Click to view Project</a>

            </div>
          </div>

          <div className="bg-secondary w-50 rounded-3 p-2">
            <img className=" p-1 w-100 rounded-4" src="playstore.png" alt="" />
            <div className="p-lg-3">
              <h5 className="">Other apps </h5>
              <p className="">For more details on building your personal college profile you can review tap the link
              </p>

              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 pb-1">Reactnative</button>
              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 pb-1">Node</button>
              <button className="me-md-2 px-3 py-1 border-1 rounded 2 bg-primary border-0 pb-1 mb-lg-4">Google Claude </button><br />

              <a className="text-white text-decoration-none " href="https://play.google.com/store/apps/dev?id=7525941460307224052&hl=en_IN">Click to view Project</a>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;
