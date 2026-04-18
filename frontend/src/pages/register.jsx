import { useState } from "react";
import { useAuth } from "../context/authContext";

const registerApi = async (user) => {
  console.log(user);
  try {
    const res = await fetch("http://localhost:3001/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const Register = () => {
  const [user, setUser] = useState({});
  const { setUserData } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = registerApi(user);
    setUserData(userData);
  }
  return (
    <>
      <form className="register-form" onSubmit={handleSubmit}>
        <lable>Name</lable>
        <input type="text" name="name" onChange={handleChange} />
        <lable>Email</lable>
        <input type="text" name="email" onChange={handleChange} />
        <lable>Password</lable>
        <input type="password" name="password" onChange={handleChange} />
        <lable>Role</lable>
        <select name="role" onChange={handleChange}>
          <option>Select role</option>
          <option value="admin">Admin</option>
          <option value="hr">HR</option>
          <option value="employee">Employee</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Register;
