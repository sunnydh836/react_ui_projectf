import React from 'react'
import Rightcontent from './Rightcontent'

const Rightcard= (props) => {
  
  return (
    <div  className='h-full w-80 shrink-0 relative overflow-hidden bg-red-600 rounded-4xl'>
        <img  className='h-full object-cover w-full ' src={props.img}></img>
        <Rightcontent tag={props.tag} color={props.color} id={props.id}/>

    </div>
  )
}

export default Rightcard