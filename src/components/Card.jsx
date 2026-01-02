import styles from'./Card.module.css'
 function Card(props)
{
    return (
        <div>
            <div style={{background:'url({props.coverPic})'}}>
            <img src={props.profilePic}alt=""/>
            <h3>{props.name}</h3>
        
            </div>
            <div>
            <p>email:{props.email}</p>
            <p>age:{props.age}</p>
            <p>city:{props.city}</p>
                <p>status:{props.status}</p>
            <p>Hobby:{props.Hobby}</p>
            </div> 
            <div>
                <h3>Skills</h3>
                <ul>
                    <li>{props.skills[0]}</li>
                </ul>
            </div>
      </div>)
}
export default Card;