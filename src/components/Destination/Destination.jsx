import Imagecard from '../Images/Imagecard'
import './Destination.css'


const Destination = ({images}) => {
  return (
    <div className='Destination_container'>
      <h1>Popular Destination</h1>
      <p className='Destination_writeup'>Suffered alteration in some form, by injected humour or good day randomised booth anim 8-bit hella wolf moon beard words.</p>
      <div className='locations'>
        {
        images.map(E=>(
          <Imagecard key={E.id} data={E}/>
        ))
      }
      </div>
    </div>
  )
}

export default Destination
