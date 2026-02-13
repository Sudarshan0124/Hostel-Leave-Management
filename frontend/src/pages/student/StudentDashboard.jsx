import { useEffect, useState } from "react";
import Appbar from "../../components/AppBar";
import HomePageButton from "../../components/HomePageButton";
import axios from "axios";

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState(null); // Track errors
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      console.error("🚨 No token found in localStorage!");
      setError("You are not authorized. Please log in again.");
      return;
    }

    (async () => {
      try {
        console.log("📡 Sending request to /student/dashboard...");
        console.log("🛠 Token being sent:", token);

        const res = await axios.post(
          "http://localhost:3000/student/dashboard",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`, // ✅ Correct format
            },
          }
        );
        

        console.log("✅ API Response:", res.data);
        setStudent(res.data.student);
      } catch (error) {
        console.error("❌ Error fetching student:", error.response ? error.response.data : error.message);
        setError("Failed to load dashboard. Try again.");
      }
    })();
  }, [token]);

  return (
    <div className="pb-20">
      {error ? (
        <h1 className="text-center text-red-500 text-xl font-bold">{error}</h1>
      ) : student ? (
        <>
          <Appbar user={student.name} />
          <div className="flex justify-center pt-10">
            <div className="w-[60%] grid grid-cols-2 gap-6">
              <HomePageButton name={"Add Parent"} linkTo="/student/addparent" />
              <HomePageButton name={"Apply for leave"} linkTo={"/student/leave"} />
              <HomePageButton name={"Check Status"} linkTo={"/student/status"} />
              <HomePageButton name={"History"} linkTo={"/student/history"} />
            </div>
          </div>
        </>
      ) : (
        <h1 className="text-center text-xl font-bold">Loading...</h1>
      )}
    </div>
  );
}
