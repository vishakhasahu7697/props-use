import React from 'react'

function Rightcontentonly(props) {
  return (
    
        <div className='absolute top-0 left-0 w-full h-full  p-8 flex flex-col justify-between'>
    <h2 className='h-14 w-14 bg-white text-2xl font-semibold rounded-full flex justify-center items-center'>{props.id+1}</h2>
    <div>
        <p className='text-1rem leading-normal text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel odio tempore voluptate assumenda eligendi officia.</p>
        <div className='flex justify-between'> 
            <button className='bg-blue-600 text-white font-medium rounded-full px-6 py-2 text-lg'>{props.tag}</button>
            <button className='bg-blue-600 text-white font-medium rounded-full px-4 py-2 text-lg'><i className="ri-arrow-right-line"></i></button>
        </div>
    
</div>
    </div>
  )
}

export default Rightcontentonly