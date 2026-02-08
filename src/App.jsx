import { useState } from "react";
import Login from "./Login";
import Items from "./Items";
import "./index.css"

function App() {
  const [token, setToken] = useState(null);

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return <Items token={token} />;
}

export default App;
