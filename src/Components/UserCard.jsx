import React from 'react'

const UserCard = ({ user }) => {
  return (
    <div className='m-4'>
        <div className='p-3 bg-gray-200 rounded shadow'>
            {user.id}
            <h3>{user.name}</h3>
            <small className='text-xs text-gray-600'>{user.email}</small>
        </div>
    </div>
  )
}

export default UserCard