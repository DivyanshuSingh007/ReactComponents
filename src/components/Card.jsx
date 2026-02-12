import './Card.css'
export default function Card({user}){
    return(
        <div className="card">
            <img src={user.img} alt={user.name} />
            <h2>{user.name}</h2>
            <p>{user.nature}</p>
            <p>{user.age}</p>
        </div>
    )
}