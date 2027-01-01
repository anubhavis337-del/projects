import React, { useState } from "react";

const StudentCard = () => {

  const [profile, setProfile]=useState(false)

  function viewProfile(){
    setProfile(true)
  }
  return (
    <div>
      <h1 className="font-bold text-4xl flex justify-center items-center">
        Students Page
      </h1>
       {/* <div className="flex justify-center items-center flex-col">
          <img className="w-64 h-64 rounded-full object-cover mt-5"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lMvqCyVL_tzQc1lsK-eykCC8gJhzZP2qOv2SFMWEoA&s=10"/>
           <h1 className="font-bold text-5xl text-black mt-5">Ishika Bhatt</h1>
           <h1 className="font-bold text-6xl text-black mt-5" >Mern Stack Developer</h1>
           <button className="w-40 h-10 bg-blue-800 border-2 rounded-2xl hover:bg-blue-500 mt-5 "
           onClick={viewProfile}>View profile
           </button>
</div> */}

<div className="flex justify-center items-center flex-col">
  <img className="w-64 h-64 rounded-full object-cover mt-5"
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lMvqCyVL_tzQc1lsK-eykCC8gJhzZP2qOv2SFMWEoA&s=10"/>
   <h1 className="font-bold text-5xl text-black mt-5">Ishika Bhatt</h1>
   <h1 className="font-bold text-6xl text-black mt-5" >Mern Stack Developer</h1>
</div>

<div>
<h1>Skills...</h1>
<ul>
  <li>JavaScript</li>
  <li>React</li>
  <li>Node.js</li>
  <li>MongoDB</li>
</ul>
</div>
</div>
        
      
      
  
  );
};

export default StudentCard;
