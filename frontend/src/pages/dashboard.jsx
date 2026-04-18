import { useAuth } from "../context/authContext";

const Dashboard = () => {
  const { userData } = useAuth();
  return (
    <>
      <p>Dashboard</p>
    </>
  );
};

export default Dashboard;
