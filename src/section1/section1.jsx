import Navbar from "./Navbar"
import Page1content from "./page1content"


function Section1(props) {
  console.log(props)
  return (
    <>
    <div className='w-full h-screen'>
        <Navbar />
    <Page1content user={props.user}/>
    </div>
  
    </>
  )
}

export default Section1