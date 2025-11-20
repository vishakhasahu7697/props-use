import React from 'react'
import Rightcontentonly from './Rightcontentonly'

function Rightcard(props) {
  return (
    <div className=' h-full w-70 rounded-4xl shrink-0  overflow-hidden relative'>
<img className='h-full w-70 rounded-4xl object-cover' src={props.img} alt="" />
  <Rightcontentonly tag={props.tag} id={props.id}/>
    </div>
  )
}

export default Rightcard