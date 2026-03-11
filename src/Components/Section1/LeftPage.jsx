import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Herotext from './Hero-text'
import Arrow from './Arrow'

const LeftPage = () => {
  return (
    <div className=' h-full w-1/3 flex flex-col justify-between'>
      <Herotext />
      <Arrow />
    </div>
  )
}

export default LeftPage