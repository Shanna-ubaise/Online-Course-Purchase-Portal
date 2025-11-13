import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

export default function Enrollments() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/enrollments/").then((res) => setCourses(res.data));
  }, []);

  return (
    <div>
      <h2>Purchased Courses</h2>
      {courses.map((en) => (
        <div key={en.id}>
          <h3>{en.course.title}</h3>
          <p>Purchased: {new Date(en.purchased_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
