import { useState } from "react";
import UserCard from "./UserCard";

function UserInput() {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="number"
        placeholder="Enter user id (1-10)"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={fetchUser}>Enter</button>

      {user && <UserCard user={user} />}
    </div>
  );
}

export default UserInput;