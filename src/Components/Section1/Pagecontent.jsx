import React from 'react'
import LeftPage from './LeftPage'
import RightPage from './RightPage'

const Pagecontent = (props) => {
  return (
    <div className=' pb-16  items-center flex justify-between h-[95vh] gap-10 ' >
      
        <LeftPage />
        <RightPage users={props.users}/>
    </div>
  )
}

export default Pagecontent