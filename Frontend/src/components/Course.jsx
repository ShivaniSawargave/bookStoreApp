import React from 'react'
import Cards from "./Cards"
import list from "../../public/list.json"
import {Link} from "react-router-dom"
function Course() {

  return (
    <>
      <div className='max-w-screen-2xl container mx:auto md:px-20 px-8 '>
        <div className='mt-28 items-center justify-center text-center'>
          <h1 className='text-2xl font-semibold md:text-4xl'>We're delighted to have you {``}
            <span className='text-pink-500'>Here! :)</span>
          </h1>
          <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat ipsam, sunt laboriosam officiis velit quod vero culpa veritatis porro nisi expedita fugiat molestiae aut doloribus, est architecto doloremque repudiandae harum?Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia dolore alias inventore obcaecati aut esse, est dolorem, voluptates sint fuga velit, nobis numquam atque molestias aspernatur eveniet possimus tempore dolorum!</p>
         <Link to="/"> <button className='btn mt-6 bg-pink-500 text-white px-4 py-2 rouded-md hover:bg-pink-700 duration-300'>Back</button></Link>
        </div>
        <div className='mt-12 grid grid-cols-1 md:grid-cols-4'>
          {list.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Course
