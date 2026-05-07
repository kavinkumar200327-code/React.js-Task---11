import React,{useEffect,useState} from 'react'
import { Link } from 'react-router-dom'

export default function UseParamHook() {
    const [user,setUser] = useState([])

    useEffect(()=> {
        fetch("https://jsonplaceholder.typicode.com/users")

        .then(res => res.json())
        .then((data)=>{
            setUser(data);
            console.log(data);
        })
    },[])
    return (
        <div className='userlist'>
            <ul>
                {user.map((person)=>(
                    <li key = {person.id}> <Link className='topic'
                    to={`/UserDetails/${person.name},${person.username},${person.email},${person.phone},${person.website},${person.address},${person.company},`}>{person.name}</Link> </li>
                ))}
            </ul>
        </div>
        
    )
}
