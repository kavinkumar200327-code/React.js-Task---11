import React from 'react'
import { useParams } from 'react-router-dom'

export default function UserDetails() {
    const { id } = useParams();
    const [name, username, email, phone, website, address, company] = id.split(",")
    return (
        <div>
            <h2>User Details</h2>
            <div className='userdetailspara'>
                <p> <strong>Name :</strong> {name}</p>
                <p> <strong>UserName:</strong> {username} </p>
                <p> <strong>Email:</strong> {email} </p>
                <p> <strong>Phone:</strong> {phone} </p>
                <p> <strong>Website:</strong> {website} </p>
                <p> <strong>Address details:</strong> {address} </p>
                <p> <strong>Company Name:</strong> {company} </p>
            </div>
        </div>
    )
}
