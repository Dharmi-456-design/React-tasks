import { useState } from "react";
import Navbar from "./components/Navbar";
import UserInput from "./components/UserInput";
import UserList from "./components/UserList";

function App() {
  const [page, setPage] = useState("");

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "api1" && <UserInput />}
      {page === "api2" && <UserList />}
    </>
  );
}

export default App;