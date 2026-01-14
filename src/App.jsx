import './App.css'
import { useCallback, useMemo, useState } from "react"
import UserList from './components/UserList/UserList'

function App() {
  const userList = [
          {
              id: 27,
              name: 'Alex',
          },
          {
              id: 35,
              name: 'John',
          },
          {
              id: 93,
              name: 'Anna',
          },
          {
              id: 3,
              name: 'Tom',
          },
          {
              id: 87,
              name: 'Lily',
          }
      ]

       const [filter, setFilter] = useState('')

       const filterUsers = useCallback((text) => {
        return userList.filter((user) => {
          return user.name.toLowerCase().includes(text.toLowerCase())
        })
       }, [userList])

       const filteredUsers = useMemo(() => {
        return filterUsers(filter)
       }, [filter, filterUsers])

  return (
    <>
      <input
        type='text'
        placeholder='Filter users'
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      
      <UserList users={filteredUsers}/>
    </>
  )
}

export default App
