import { useEffect, useState } from 'react'
import { addDoc, collection, query, onSnapshot, deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'

import './App.css'

function App() {
  const [data, setData] = useState({ name: '', age: '', salary: '' })
  const [alldata, setAlldata] = useState([])
  const [id, setId] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  const saveData = async (e) => {
    e.preventDefault()
    if (id !== '') {
      await updateDoc(doc(db, "users", id), data)
    } else {
      await addDoc(collection(db, "users"), data)
    }
    setData({ name: '', age: '', salary: '' })
    setId('')
  }

  useEffect(() => {
    const q = query(collection(db, "users"))
    const unsub = onSnapshot(q, (querySnapshot) => {
      let todosArray = []
      querySnapshot.forEach((doc) => {
        todosArray.push({ ...doc.data(), id: doc.id })
      })
      setAlldata(todosArray)
    })
    return () => unsub()
  }, [])

  const delData = async (id) => {
    await deleteDoc(doc(db, "users", id))
  }

  const editData = async (id) => {
    let res = await getDoc(doc(db, "users", id))
    setData(res.data())
    setId(id)
  }

  return (
    <>
      <div>
        <form onSubmit={saveData}>
          Name:
          <input type="text" name="name" onChange={handleChange} value={data.name} /> <br /> <br />
          Age:
          <input type="number" name="age" onChange={handleChange} value={data.age} /> <br /> <br />
          Salary:
          <input type="number" name="salary" onChange={handleChange} value={data.salary} /> <br /> <br />
          <input type="submit" value={id ? "Update" : "Save"} />
        </form>

        <table border={1} style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <td>Id</td>
              <td>Name</td>
              <td>Age</td>
              <td>Salary</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {alldata.map((i, index) => (
              <tr key={i.id}>
                <td>{index + 1}</td>
                <td>{i.name}</td>
                <td>{i.age}</td>
                <td>{i.salary}</td>
                <td>
                  <button onClick={() => editData(i.id)}>Edit</button>
                  <button onClick={() => delData(i.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
