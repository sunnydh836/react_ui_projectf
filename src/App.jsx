import React from 'react'
import Section1 from './Components/Section1/Section1.jsx'
import Section2 from './Components/Section2/Section2.jsx'

const App = () => {
  const users=[
    {
      img:'https://i.pinimg.com/736x/41/c4/bc/41c4bc20cddc7406165b9ab09d2b4022.jpg',
      intro:'',
      color:'black',
      tag:'Satisfied'




    },
    {
      img:'https://i.pinimg.com/736x/9a/73/cb/9a73cbcc3b377445453cce045d505fae.jpg',
      intro:'',
      color:'lightseagreen',
      tag:'undeserve'
    },
    {
      img:'https://i.pinimg.com/736x/70/3e/d4/703ed44465936bb1d61a6160c66c6603.jpg',
      intro:'',
      color:'blue',
      tag:'Underbanked'
    }
    ,
    {
      img:'https://i.pinimg.com/736x/97/29/82/972982ec787befacdc9df0bef36eb708.jpg',
      intro:'',
      color:'red',
      tag:'Underbanked'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      

    </div>
  )
}

export default App