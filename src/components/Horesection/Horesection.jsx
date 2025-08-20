import React from 'react'
import "./Horesection.css"
import Button from '../Button/Button'

const Horesection = () => {
  return (
    <>
      <div className="Horesection_rapper">
        <div className="Horesection_rap">
            <div className="Horesection_text1">
                <div className="Horesection_text2">
                    <h1 className='Horesection'>Australia</h1>
                    <p className='Horesection_subtext'>Pixel perfect design with awesome contents</p>
                    <Button text="Explore Now" onClick={()=> alert("Button clicked")} className="btnExplorenow"/>
                </div>

            </div>
        </div>
        
      </div>
    </>
  )
}

export default Horesection
