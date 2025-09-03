import { useState } from "react";
import { BottomWarning } from "../Components/BottomWarning";
import { Button } from "../Components/Button";
import { Heading } from "../Components/Heading";
import { InputBox } from "../Components/InputBox";
import { SubHeading } from "../Components/SubHeading";
import axios from "axios";
import { useNavigate } from "react-router";

export function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function HandleSignUp() {
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:3000/api/v1/user/signup",
        {
          username: email,
          password,
          name,
        }
      );
      localStorage.setItem("token", response?.data?.token);
      navigate("/");
    } catch (error) {
      console.error("❌ Backend Error:", error?.response?.data);
      console.error("Status:", error?.response?.status);
      console.error("Error during sign up:", error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="h-screen bg-slate-300 flex justify-center items-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 pb-4 h-max px-4">
          <Heading label="SignUp" />
          <SubHeading label="Enter your credential to acess your account" />
          <InputBox
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="Enter your name"
            label="Name"
          />
          <InputBox
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            placeholder="Enter your email"
            label="Email"
          />

          <InputBox
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder="Enter your password"
            label="Password"
          />
        </div>{" "}
        <div className="pt-4">
          <Button label={"Sign in"} onClick={HandleSignUp} disabled={loading} />
        </div>
        <BottomWarning
          to={"/signin"}
          label={"Don't have a account?"}
          buttonText={"Sign In"}
        />
      </div>
    </div>
  );
}
