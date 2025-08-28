import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function App() {
  const [formdata, setformdata] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handledata = (e) => {
    e.preventDefault();

    fetch('http://localhost:8000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formdata)
    })
      .then(res => res.json())
      .then(data => {
        console.log(data.message);

        // Clear input fields
        setformdata({ username: "", password: "" });

        // Navigate to Welcome page
        navigate("/welcome");
      });
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form 
        onSubmit={handledata} 
        className="bg-white p-10 rounded-lg shadow-md flex flex-col gap-6 w-96"
      >
        <h1 className="text-3xl font-bold text-center">Login Form</h1>
        
        <input
          type="text"
          placeholder="Username"
          value={formdata.username}
          onChange={(e) => setformdata({ ...formdata, username: e.target.value })}
          className="border-2 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={formdata.password}
          onChange={(e) => setformdata({ ...formdata, password: e.target.value })}
          className="border-2 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button 
          type="submit" 
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default App;
