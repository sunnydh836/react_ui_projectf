import React from 'react'
import Rightcard from './Rightcard'

const RightPage = (props) => {
  return (
    <div id='right' className='py-10 h-full w-2/3 flex flex-nowrap gap-10 overflow-x-auto '>
      {props.users.map(function(elem,idx){
        return <Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightPage