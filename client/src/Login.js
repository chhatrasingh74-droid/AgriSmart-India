import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {

  const[ email, setEmail] =useState();
  const[passwword, setPasswod]=useState();
  const navigate = useNavigate();

  function handleEmailChange(event){
    setEmail(event.target.event) 
  }

  function handlePasswordChange(event){
    setPasswod(event.target.event)
  }

  function submitbutton(event){
    event.preventDefault();
    //alert("login succesfull")

    navigate('/home');

  }
  return (
    <div>
        <form>
        <label>Email</label>
<input type='Email'placeholder='enter your email'value={email} onChange={handleEmailChange}/><br></br>

<label>Passoword</label>
<input type='password' placeholder='enter your password'value={passwword} onChange={handlePasswordChange}/><br></br>

<button onClick={submitbutton} >submit</button>
</form>

      
    </div>
  )
}

export default Login
