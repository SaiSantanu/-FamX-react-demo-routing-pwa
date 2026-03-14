import { useEffect, useState } from "react";
import "./User.css";

function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <>
      <h1 className="head">Users</h1>
      <div className="users-grid">
        {users.map(user => (
          <div className="user" key={user.id}>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default User;
