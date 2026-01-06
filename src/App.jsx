import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [userName, setUserName] = useState('')
  const onChangeItemName = (event) => {
    setUserName(event.target.value)
  }
  const [firstName, setFirstName] = useState('')
  const onChangeFirstName = (event) => {
    setFirstName(event.target.value)
  }
  const [lastName, setLastName] = useState('')
  const onChangeLastName = (event) => {
    setLastName(event.target.value)
  }

  const genderOptions = ['Male', 'Female', 'Other']
  const [gender, setGender] = useState("Male")
  const hobbiesOptions = ['Reading', 'Traveling', 'Gaming', 'Cooking']
  const [hobbies, setHobbies] = useState([])
  const roleOptions = ['Admin', 'User', 'Guest']
  const [role, setRole] = useState("User")

  return (
    <div>
      <p>User Name</p>
      <p><input type="text" style={{ color: "red", fontSize: "1.5rem" }} id='userName' name='userName' value={userName} onChange={onChangeItemName} /></p>
      <p>First Name</p>
      <p><input type="text" style={{ color: "blue", fontSize: "1.5rem" }} id='firstName' name='firstName' value={firstName} onChange={onChangeFirstName} /></p>
      <p>Last Name</p>
      <p><input type="text" style={{ color: "green", fontSize: "1.5rem" }} id='lastName' name='lastName' value={lastName} onChange={onChangeLastName} /></p>
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Gender</div>
        {genderOptions.map((g) => (
          <label key={g} style={{ display: "block", marginBottom: 4 }}>
            <input
              type="radio"
              name="gender"
              value={g}
              checked={gender === g}
              onChange={(e) => setGender(e.target.value)}
              style={{ marginRight: 8 }}
            />
            {g}
          </label>
        ))}
      </div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Hobbies</div>
        {hobbiesOptions.map((hobby) => (
          <label key={hobby} style={{ display: "block", marginBottom: 4 }}>
            <input
              type="checkbox"
              name="hobbies"
              value={hobby}
              checked={hobbies.includes(hobby)}
              onChange={(e) => {
                if (e.target.checked) {
                  setHobbies([...hobbies, hobby]);
                } else {
                  setHobbies(hobbies.filter((h) => h !== hobby));
                }
              }}
              style={{ marginRight: 8 }}
            />
            {hobby}
          </label>
        ))}
      </div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Role</div>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: 8, fontSize: 16 }}
        >
          {roleOptions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <p>Usename:{userName}</p>
      <p>First Name:{firstName}</p>
      <p>Last Name:{lastName}</p>
      <p>Gender:{gender}</p>
      <p>Hobbies:{hobbies.join(", ")}</p>
      <p>Role:{role}</p>

    </div>

  )
}

export default App