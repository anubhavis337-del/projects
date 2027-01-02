import React, { useState } from "react";

const StudentCard = () => {

  const [profile, setProfile]=useState(false)
  function viewProfile(){
    setProfile(true)
    
  }
function backToProfile(){
  setProfile(false)
}
  return (
    <div>
      <h1 className="font-bold text-4xl flex justify-center items-center">
        Students Page
      </h1>
      {!profile && (
       <div className="flex justify-center items-center flex-col">
          <img className="w-64 h-64 rounded-full object-cover mt-5"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lMvqCyVL_tzQc1lsK-eykCC8gJhzZP2qOv2SFMWEoA&s=10"/>
           <h1 className="font-bold text-5xl text-black mt-5">Ishika Bhatt</h1>
           <h1 className="font-bold text-6xl text-black mt-5" >Mern Stack Developer</h1>
           <button className="w-40 h-10 bg-blue-800 border-2 rounded-2xl hover:bg-blue-500 mt-5 "
           onClick={viewProfile}>View profile
           </button>
          
</div>
      )}

{profile && (
<div className="flex justify-center items-center md:flex-row sm:flex-col px-10 py-10 gap-40">
<div className="">
  <img className="w-64 h-64 rounded-full object-cover "
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lMvqCyVL_tzQc1lsK-eykCC8gJhzZP2qOv2SFMWEoA&s=10"/>
   <h1 className="font-bold text-5xl text-black mt-5">Ishika Bhatt</h1>
   <h1 className="font-bold text-6xl text-black mt-5" >Mern Stack Developer</h1>
</div>

<div className="flex flex-col ml-10">
<h1 className="font-bold text-5xl text-black mt-5">Skills...</h1>
<ul className="font-bold text-4xl text-black mt-5 list-disc">
  <li>JavaScript</li>
  <li>React</li>
  <li>Node.js</li>
  <li>MongoDB</li>
</ul>

<h1 className="font-bold text-5xl text-black mt-5">Introduction</h1>
<p className="font-bold text-2xl text-black mt-5">
  I am a passionate Mern Stack Developer with experience in building scalable web applications.
</p>

<button className="w-40 h-10 bg-blue-800 border-2 rounded-2xl hover:bg-blue-500 mt-5" onClick={backToProfile}>
  Back to Profile
</button>
</div>
</div>
)}
</div>
        
      
      
  
  );
};

export default StudentCard;
