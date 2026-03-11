import React from 'react'

const Rightcontent = (props) => {
  return (
  <div className=' absolute flex flex-col justify-between p-8 top-0 left-0 h-full w-full  '>
            <h2 className='h-12 w-12 bg-white rounded-full items-center flex justify-center font-medium text-2xl'>{props.id+1}</h2>
            <div >
                <p className='text-xl font-no mb-10 text-white '> Blip zara moonwalks through a toaster,
while pixels argue about the color of Tuesday.
A penguin files taxes on Mars,
and the alphabet forgets where it parked.</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className='text-white  rounded-full px-8 py-2 items-center font-medium'>{props.tag}</button>
                    <button style={{backgroundColor:props.color}} className='text-white  rounded-full px-3 py-2 items-center font-medium'><i class="ri-arrow-right-long-line"></i></button>
                </div>
            </div>

        </div>
  )
}

export default Rightcontent