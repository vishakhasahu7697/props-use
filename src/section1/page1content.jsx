import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

function Page1content(props) {
  console.log(props)
  return (
    <div className='px-18 py-10  flex gap-10 items-center h-[90vh] '>
        <Leftcontent />
        <Rightcontent user={props.user}/>
    </div>
  )
}

export default Page1content