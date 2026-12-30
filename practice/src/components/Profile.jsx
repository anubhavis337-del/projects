import React from 'react'

const Profile = () => {
  return (
    <div className='flex flex-col md:flex-row max-h-full h-auto gap-20 px-10 py-10 items-center '>
     
      <div>
        <img className='h-100 w-100 rounded-full'
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdOGpCUCafkj9d6F31JX_8jDx5BkX1aiG68AWPDziiaQ&s=10'/>
  <h1 className='text-6xl text-blue-950 font-bold mt-3'>Full Stack Developer</h1>
        <h1 className='text-5xl font-bold mt-5'>Anubhavi Singh</h1>
      </div>

      <div>
        <h1  className='text-5xl font-bold '>My learning Goal</h1>
       <ol className='list-disc text-2xl ml-4'>
        <li>Javascript</li>
        <li>DSA</li>
        <li>TypeScript</li>
        <li>AiBasics</li>
        <li>Database</li>
       </ol>

       <h1 className='text-5xl font-bold mt-10'>MY FAVOURITE TECHNOLOGY</h1>
       <p className='text-2xl mt-3'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nobis, asperiores quis magnam doloremque co.</p>
       <p className='text-2xl mt-3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit, optio.</p>
      </div>
    </div>
  )
}

export default Profile
