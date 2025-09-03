import { useState } from "react";
import { BottomWarning } from "../Components/BottomWarning";
import { Button } from "../Components/Button";
import { Heading } from "../Components/Heading";
import { InputBox } from "../Components/InputBox";
import { SubHeading } from "../Components/SubHeading";
import axios from "axios";
import { useNavigate } from "react-router";

export function SignIn() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const signIn = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/user/signin",
        {
          username: email,
          password,
        }
      );
      localStorage.setItem("token", response?.data?.token);
      navigate("/");
    } catch (error) {
      console.error("Error signing in:", error);
      setError("Failed to sign in");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="h-screen bg-slate-300 flex justify-center items-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 pb-4 h-max px-4">
          <Heading label="SignIn" />
          <SubHeading label="Enter your credential to acess your account" />
          <InputBox
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            label="Email"
          />
          <InputBox
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            label="Password"
          />
        </div>{" "}
        <div className="pt-4">
          <Button label={"Sign in"} onClick={signIn} />
        </div>
        <BottomWarning
          to={"/signup"}
          label={"Don't have a account?"}
          buttonText={"Sign Up"}
        />
      </div>
    </div>
  );
}
