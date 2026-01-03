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
    return (
      <div className="flex justify-center py-8">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-32 h-32 bg-gray-300 rounded-full mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-48 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-32"></div>
        </div>
      </div>
    );
  }

  const { name, location, avatar_url, bio, public_repos, followers, following } = userData;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto border border-gray-200">
      <div className="flex flex-col items-center">
        <img
          src={avatar_url}
          alt="User Avatar"
          className="w-32 h-32 rounded-full border-4 border-swiggy-orange mb-4 object-cover"
        />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{name}</h2>
        <p className="text-gray-600 mb-4 flex items-center gap-2">
          <span className="text-swiggy-orange">📍</span>
          {location}
        </p>
        {bio && (
          <p className="text-gray-600 text-center mb-4 italic">{bio}</p>
        )}
        <div className="flex gap-6 mt-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-800">{public_repos}</div>
            <div className="text-sm text-gray-600">Repositories</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{followers}</div>
            <div className="text-sm text-gray-600">Followers</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{following}</div>
            <div className="text-sm text-gray-600">Following</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
