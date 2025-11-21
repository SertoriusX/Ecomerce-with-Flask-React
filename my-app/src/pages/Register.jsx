import React from 'react'
import RegisterHook from '../hook/RegisterHook'
import BaseUrl from '../api/BaseUrl'
export default function Register() {
    const {register,message,error,handleChange,sendForm} =RegisterHook(BaseUrl)
  return (
    <div>
        {message&&(<h1>{message}</h1>)}
        {error&&(<h1>{error}</h1>)}

        <form action="" onSubmit={sendForm}>
            <input type="text" name='username' value={register.username} onChange={handleChange} placeholder='username' />
            <input type="text" name='email' value={register.email} onChange={handleChange} placeholder='email' />
            <input type="password" name='password' value={register.password} onChange={handleChange} placeholder='password' />
            <input type="password" name='confirmPassword' value={register.confirmPassword} onChange={handleChange} placeholder='confirm Password' />



            <button type='submit'>Register</button>

        </form>
      
    </div>
  )
}
