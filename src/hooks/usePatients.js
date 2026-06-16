import { useState, useEffect } from "react";
import axios from "axios";

function usePatients() {
  const [users, setUsers] = useState([]);

  // ❌ WRONG PRACTICE (tried this — API called every render)
  // axios.get("https://jsonplaceholder.typicode.com/users")
  //   .then((response) => setUsers(response.data));

  // ✅ CORRECT — runs only once on mount
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch((error) => console.log(error));
  }, []);

  return { users };
}

export default usePatients;