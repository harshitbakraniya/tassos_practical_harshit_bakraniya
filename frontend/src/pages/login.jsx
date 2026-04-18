import { useState } from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const loginApi = async (user) => {
  console.log(user);
  try {
    const res = await fetch("http://localhost:3001/api/auth/login", {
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

const Login = () => {
  const [user, setUser] = useState({});
  const { setUserData } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = loginApi(user);
    setUserData(userData);
    navigate("/")
  };

  return (
    <>
      <form className="register-form" onSubmit={handleSubmit}>
        <lable>Email</lable>
        <input type="text" name="email" onChange={handleChange} />
        <lable>Password</lable>
        <input type="password" name="password" onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Login;
