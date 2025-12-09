import React from 'react'

function Dashboard() {
    const auth=JSON.parse(localStorage.getItem('auth'))
  return (
    <div>
        <h2>Welcome ,{auth.username}</h2>
        <h3>Role:{auth.role}</h3>
        <a href='/admin'>Go to  Admin</a>
        <br />
        <button onClick={()=>{localStorage.removeItem('auth');
            window.location.href='/login'
        }}>
            Logout
        </button>
    </div>
  )
}

export default Dashboard