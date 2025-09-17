import React from 'react'
import users from './Data/users.js'
import UserCard from './Components/UserCard.jsx';

const App = () => {
  console.log(users);
  return (
    <div>
      <h1>Users Data</h1>
      {
        users.length > 0 ?
        users.map((user) => {
          return (
            <UserCard user={user}/>
          )
        }) : <small>No records</small>
      }
    </div>
  )
}

export default App