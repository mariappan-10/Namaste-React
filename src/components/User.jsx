import { useEffect, useState } from "react";
import { GITHUB_API_URL } from "../utils/constants";

const User = () => {
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    // Simulating a fetch call
    const user = await fetch(GITHUB_API_URL);
    const json = await user.json();
    setUserData(json);
  };

  if (userData === null) {
    return <h1>Loading....</h1>;
  }

  const { name, location, avatar_url } = userData;

  return (
    <div className="user-card">
      <h2>Name: {name}</h2>
      <h3>Location: {location}</h3>
      <img src={avatar_url} alt="User Avatar" />
    </div>
  );
};

export default User;
