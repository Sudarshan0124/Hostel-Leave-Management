import Heading from "../../components/Heading";
import SubHeading from "../../components/SubHeading";
import BottomWarning from "../../components/BottomWarning";
import InputBox from "../../components/InputBox";
import Button from "../../components/Button";
import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function StudentSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [usn, setUsn] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [hostel, setHostel] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    // 🔴 Prevent form submission if any field is empty
    if (!name || !email || !usn || !phone || !password || !hostel) {
      toast.error("All fields are required!", {
        position: "top-right",
        autoClose: 2000,
        theme: "dark",
      });
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/student/signup", {
        name,
        email,
        usn,
        phoneNumber: phone,
        password,
        hostel,
      });

      // ✅ Store token safely
      localStorage.setItem("token", res.data.token);

      toast.success("Signup success! Redirecting to dashboard...", {
        position: "top-right",
        autoClose: 2000,
        theme: "dark",
      });

      // ⏳ Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate("/student/dashboard");
      }, 2000);
    } catch (error) {
      // ✅ Handle error properly
      toast.error(error.response?.data?.error || "Signup failed. Try again!", {
        position: "top-right",
        autoClose: 2000,
        theme: "dark",
      });
    }
  };

  return (
    <div className="bg-colour h-screen flex flex-col items-center justify-center">
      <div className="bg-white flex flex-col justify-center p-4 rounded-lg">
        <ToastContainer />
        <Heading label="Sign up" />
        <SubHeading label="Enter your information to create your account" />
        <InputBox label="Name" onChange={(e) => setName(e.target.value)} />
        <InputBox label="Email" onChange={(e) => setEmail(e.target.value)} />
        <InputBox label="USN" onChange={(e) => setUsn(e.target.value)} />
        <InputBox label="Phone Number" onChange={(e) => setPhone(e.target.value)} />
        <InputBox label="Hostel" onChange={(e) => setHostel(e.target.value)} />
        <InputBox label="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
        <Button label="SignUp" onClick={handleSubmit} />
        <BottomWarning label="Already have an account?" underline="Login" toLink="./signin" />
      </div>
    </div>
  );
}
