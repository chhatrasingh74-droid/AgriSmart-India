import React, { useState } from 'react'
import'./css/Registartion.css'

function Registor() {
  

  const[email, setEmail] =useState();
  const[name, setName] =useState();
  const[password, setpassword] =useState();
  function handleNameChange(event){
    setName(event.target.value);
    console.log(event.target.value);
  }
  function handleEmailChange(event){
    setEmail(event.target.value);

  }
  function handlePasswordChange(event){
    setpassword(event.target.value);
  }

  function submitbutton(event){
    event.preventDefault();
    alert("registor Succesfull");

  }
  return (
    <div>
      <form>
        
        <label>Name</label>
     <input type='text'placeholder='Enter your name'value={name} onChange={handleNameChange}/><br></br>

     <label>Email</label>
<input type='Email'placeholder='enter your email'onChange={handleEmailChange}/><br></br>

<label>Passoword</label>
<input type='password' placeholder='enter your password'onechange={handlePasswordChange}/><br></br>

<button onClick={submitbutton} >Register</button>

      </form>
    </div>
  )
}

export default Registor
