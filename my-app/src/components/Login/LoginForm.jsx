import React from 'react'

export default function LoginForm({login, message, error, handleChange, sendForm }) {
  return (
    <div>
       <div>
        {message&&(<h1>{message}</h1>)}
        {error&&(<h1>{error}</h1>)}

        <form action="" onSubmit={sendForm}>
            <input type="text" name='username' value={login.username} onChange={handleChange} placeholder='username' />
            <input type="password" name='password' value={login.password} onChange={handleChange} placeholder='password' />
            <button type='submit'>login</button>

        </form>
      
    </div>
    </div>
  )
}
