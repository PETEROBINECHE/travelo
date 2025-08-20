import React from 'react'
import './Newsletter.css'

const Newsletter = () => {
  return (
    <div className='Suscribe'>
     <section className='sec'>
       <div className='News'>
        <h1>Subscribe Our Newsletter</h1>
       <p>Subscribe newsletter to get offers and about new places to discover.</p>
      </div>
      <div className='Button'>
        <input placeholder='Your mail' className='btn_j'/>
        <button>Suscribe</button>
      </div>
     </section>
    </div>
  )
}

export default Newsletter
