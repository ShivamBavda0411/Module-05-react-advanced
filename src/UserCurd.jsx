import React, { useState, useEffect } from "react";
import axios from "axios";


export default function UserCrud() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API = "http://localhost:5000/users";

  // GET users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // POST new user
  const addUser = async () => {
    try {
      setLoading(true);
      await axios.post(API, newUser);
      setNewUser({ name: "", email: "" });
      fetchUsers();
    } catch {
      setError("Failed to add user.");
    } finally {
      setLoading(false);
    }
  };

  // PUT update user
  const updateUser = async (id) => {
    const name = prompt("Enter new name:");
    const email = prompt("Enter new email:");
    try {
      setLoading(true);
      await axios.put(`${API}/${id}`, { name, email });
      fetchUsers();
    } catch {
      setError("Failed to update user.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE user
  const deleteUser = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    } catch {
      setError("Failed to delete user.");
    } finally {
      setLoading(false);
    }
  };

  // Render loading spinner
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Render error message
  if (error) {
    return (
      <div style={{ color: "red", textAlign: "center", marginTop: "50px" }}>
        {error}
        <br />
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>React API CRUD with Loading & Error Handling</h1>
      <input
        placeholder="Name"
        value={newUser.name}
        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
      /> <br /> <br />
      <input
        placeholder="Email"
        value={newUser.email}
        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
      /> <br /> <br />
      <button onClick={addUser}>Add User</button>

      <table
        border={1}
        cellPadding={10}
        style={{ margin: "20px auto", minWidth: "400px" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => updateUser(u.id)}>Update</button>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

     
    </div>
  );
}
