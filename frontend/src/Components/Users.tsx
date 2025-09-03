import axios from "axios";
import { set } from "mongoose";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
interface User {
  _id: string;
  name: string;
  email: string;
}
export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<string>("");

  // Add debouncing
  useEffect(() => {
    const timer = setTimeout(async function fetchUsers() {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/user/bulk?filter=" + filter
        );
        setUsers(response?.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [filter]);
  return (
    <div className="mt-8 px-5">
      <div className="font-bold mt-6 text-lg ">Users</div>
      <div className="my-2">
        <input
          type="text"
          placeholder="Search users..."
          className="w-full px-2 py-1 border rounded border-slate-200"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="px-3">
        {users.map((user) => (
          <User user={user} key={user?._id} />
        ))}
      </div>
    </div>
  );
}

function User({ user }) {
  const navigate = useNavigate();
  return (
    <div className="flex justify-between">
      <div className="flex">
        <div
          className="rounded-full h-12 w-12 bg-slate-200 flex justify-center
              mt-1 mr-1"
        >
          <div className="flex flex-col justify-center h-ful">
            <div>{user?.name?.split("")?.[0]}</div>
          </div>
        </div>
        <div className="flex items-center mx-2 font-medium">{user?.name}</div>
      </div>
      <button
        className="bg-neutral-900 text-white rounded px-4 m-1"
        onClick={() => {
          navigate(`/send/id/${user?._id}/name/${user?.name}`);
        }}
      >
        Send Money
      </button>
    </div>
  );
}
