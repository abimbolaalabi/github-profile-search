import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [username, setUserName] = useState("")
  const [user, setUser] = useState(null)
  const [error, setError] = useState("")

  const getUser = async () => {
    await fetch(`https://api.github.com/users/${username}`)
      .then((res) => {
        if (!res.ok) {
          setError("User is not found")
          setUser("");
          return null;
        }
        return res.json()
      })
      .then((data) => {
        if (data) {
          setUser(data);
          setError("")
        }
      })
      .catch((error) => {
        setError("something went wrong")
        setUser("")
        console.log(error)
      })
  }

  useEffect(() => {
    getUser()
  }, [])


  return (
    <>
      <div>
        <input type="text" placeholder='Enter Github username' value={username} onChange={(e) => setUserName(e.target.value)} />
        <button onClick={getUser}>get User</button>
        {error && (
          <p>{error}</p>
        )}
        {user && (
          <div>
            <img src={user?.avatar_url} alt="" />
            <h2>{user?.name}</h2>
            <span>{user?.bio}</span>
            <p>{user?.public_repos}</p>
            <span></span>
          </div>
        )}
      </div>
    </>
  )
}

export default App
