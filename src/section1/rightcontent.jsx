import Rightcard from "./Rightcard"

import 'remixicon/fonts/remixicon.css'

function Rightcontent(props) {
  return (
    <div id="rightbox" className='h-full w-2/3 overflow-x-auto rounded-4xl p-6 flex gap-10 flex-nowrap'>
      {props.user.map(function(elem,idx){

        return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag}/>

      })}
    </div>

    
  )
}

export default Rightcontent