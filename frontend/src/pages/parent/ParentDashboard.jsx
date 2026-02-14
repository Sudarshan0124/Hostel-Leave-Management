import { useEffect, useState } from "react";
import Appbar from "../../components/AppBar";
import Table from "../../components/Table";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';

export default function ParentDashboard() {

  const [leaveData, setLeaveData] = useState("");
  const [parentData, setParentData] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const token = localStorage.getItem("token"); // ✅ Get token here for clarity
        const response = await axios.post(
          "http://localhost:3000/parent/dashboard",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`, // ✅ Fixed header value
            },
          }
        );
        setLeaveData(response.data.leaveDetails);
        setParentData(response.data.parent);
        console.log("FULL RESPONSE:", response.data);
        console.log(response.data.parent);
      } catch (err) {
        console.log(err);
        toast.error("Failed to fetch parent dashboard data"); // optional toast for error
      }
    };

    getData();
  }, []);

  return (
    <div>
      <ToastContainer />
      {
        parentData
          ? <Appbar user={parentData.name} />
          : <Appbar user={"User"} />
      }
      {
        leaveData && leaveData.length > 0
          ? <Table leaveData={leaveData} setLeaveData={setLeaveData} />
          : <h1 className="flex items-center justify-center mt-20 font-bold text-xl">
              Nothing to approve or reject
            </h1>
      }
    </div>
  );
}
