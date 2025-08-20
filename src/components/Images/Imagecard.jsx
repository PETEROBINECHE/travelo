import './Imagecard.css'

const Imagecard = ({data}) => {
  return (
    <div className='image_container'>
      <div className='Places' style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)),url(${data.image})`}}>
        <p className='Country'>{data.country}</p>
        <p className='visit'>{data.count}</p>
      </div>

    </div>
  )
}

export default Imagecard
