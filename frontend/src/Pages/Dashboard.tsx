import { useNavigate } from "react-router";
import { Appbar } from "../Components/Appbar";
import { Balance } from "../Components/Balance";
import { Users } from "../Components/Users";
import { useEffect, useState } from "react";
import axios from "axios";

export function Dashboard() {
  const [balance, setBalance] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin");
      console.log("User is not authenticated");
    } else {
      const fetchData = async () => {
        try {
          const response = await axios.get(
            "http://localhost:3000/api/v1/account/balance",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          console.log(response?.data);
          setBalance(response?.data?.balance || 0);
        } catch (error) {
          console.error("Error fetching balance:", error);
        }
      };
      fetchData();
    }
  }, []);

  return (
    <div>
      <Appbar />
      <div className="m-8">
        {" "}
        <Balance value={balance.toFixed(2)} />
        <Users />
      </div>
    </div>
  );
}
