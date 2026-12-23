import { useState, useEffect } from 'react';

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await fetch('/api/users');
    setUsers(await res.json());
  };

  useEffect(() => {
    loadUsers();
    const timer = setInterval(loadUsers, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, age }),
    });
    setName("");
    setAge("");
    loadUsers();
  };

  return (
    <div>
      <h1>Registration Page</h1>
      <form onSubmit={handleSubmit}>
        Name: <input value={name} onChange={(e) => setName(e.target.value)} /> <br /><br />
        Age: <input value={age} onChange={(e) => setAge(e.target.value)} /> <br /><br />
        <button type="submit">Submit</button>
      </form>

      <h2>Registered List</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u.name} - {u.age}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
