import "./Button.css"

const Button = (props) => {
  return (
    <div className='popularbtn'>
      <button onClick={props.onClick} className={props.className}>{props.text}</button>
    </div>
  )
}

export default Button
