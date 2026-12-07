import { useEffect, useState } from "react";
import axios from "axios";

const NearbyUsers = () => {
  const [users, setUsers] = useState<any[]>([]);

  const fetchNearby = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res = await axios.get(
        `http://localhost:5000/users/nearby?lat=${latitude}&lng=${longitude}&distance=1000`
      );
      setUsers(res.data);
    });
  };

  useEffect(() => {
    fetchNearby();
  }, []);

  return (
    <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-green-600 mb-4">Nearby Users</h2>
      {users.length === 0 && <p>No users nearby.</p>}
      {users.map((user) => (
        <div key={user._id} className="border border-gray-300 rounded-md p-4 mb-3 bg-blue-50 hover:bg-blue-100 transition duration-200">
          <p className="text-lg font-bold"><strong>{user.name}</strong></p>
          <p className="text-sm text-gray-700">{user.address}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default NearbyUsers;