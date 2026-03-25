import React, { useState } from 'react'
import styless from'./AddUser.module.css'
import Button from './Components/iu/Button'
import InType from './Components/iu/InType'

const AddUser = () => {

  const [userName,setUserName] = useState('')
  const [userAge, setUserAge] = useState('')
  const [users, setUsers] = useState([])



  const nameChangeHandler=(event) => {
        setUserName(event.target.value)
  }

  const ageChangeHandler=(event) => {
    setUserAge(event.target.value)

  }

  const addUserBtn =(e) => {
    e.preventDefault()
    const newUser ={
      name:userName,
      age:userAge,
      id:Math.random().toString()
    }
    setUsers(prevUsers => [...prevUsers], newUser)

    setUserName('')
    setUserAge('')
  }



  return (
    <div>
       <form className={styless.input} >
        <label htmlFor="userName">User Name</label>
        <input placeholder='Введите ваше имя'
         id='userName' 
         type="text"
         value={userName}
         onChange={nameChangeHandler}
         />
        <label htmlFor="userAge">User Age</label>
        <input placeholder='Введите ваш возраст' 
        id='userAge' 
        type="text" 
        value={userAge}
        onChange={ageChangeHandler}
        />
        <Button onClick={addUserBtn}>ADD USER</Button> 

        {/* <InType place='Введите что-то'></InType> */}
        </form> 
        {users.map(e => (
        <div>
          <p>{e.name}</p>
          <p>{e.age}</p>
        </div>
       ))}
    </div>
       
  )
}

export default AddUser