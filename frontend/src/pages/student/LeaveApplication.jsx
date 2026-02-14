import Heading from "../../components/Heading";
import SubHeading from "../../components/SubHeading";
import InputBox from "../../components/InputBox";
import Button from "../../components/Button";
import axios from "axios";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

export default function LeaveApplication() {
  const [dateOfLeave, setDateOfLeave] = useState("");
  const [dateOfReturn, setDateOfReturn] = useState("");
  const [reason, setReason] = useState("");
  const token = localStorage.getItem("token");

  const handleSubmit = async () => {
    if (!dateOfLeave || !dateOfReturn || !reason) {
      toast.error("All fields are required!", { theme: "dark" });
      return;
    }

    try {
      console.log("Date Type:", typeof dateOfLeave); // Debugging log
      const wardenId = "PUT_REAL_WARDEN_ID_HERE"; // temporary test

      const response = await axios.post(
        "http://localhost:3000/student/leave",
        {
          dateOfApplication: dateOfLeave , // new Date(dateOfLeave).toISOString() ✅ Convert to ISO
          dateOfReturn: dateOfReturn , // new DaOfRette(dateurn).toISOString() ✅ Convert to ISO
          reason,
          wardenId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ Fix header format
          },
        }
      );

      console.log(response.data);
      toast.success(response.data.message, { theme: "dark" });
    } catch (err) {
      console.error("Error:", err);
      toast.error(err.response?.data?.error || "Something went wrong!", { theme: "dark" });
    }
  };

  return (
    <div className="bg-colour h-screen flex flex-col items-center justify-center">
      <div className="bg-white flex flex-col justify-center p-4 rounded-lg">
        <ToastContainer theme="dark" />
        <Heading label={"Leave Application"} />
        <SubHeading label={"Send the details to apply for leave"} />
        <InputBox label={"Date of Leave"} type="date" onChange={(e) => setDateOfLeave(e.target.value)} />
        <InputBox label={"Date of Return"} type="date" onChange={(e) => setDateOfReturn(e.target.value)} />
        <InputBox label={"Reason"} onChange={(e) => setReason(e.target.value)} />
        <Button label={"Apply Leave"} onClick={handleSubmit} />
      </div>
    </div>
  );
}
