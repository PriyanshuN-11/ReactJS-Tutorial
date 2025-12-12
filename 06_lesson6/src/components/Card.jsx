const Card = (props) => {
   return(
    <>
    <div className="card">
      <img src={props.img} alt="Profile" />
      <h2>{props.user}  {props.age}</h2>
      <p>{props.position}</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
      <button className="btn">Click Me</button>
    </div>
    </>
   )
}

export default Card