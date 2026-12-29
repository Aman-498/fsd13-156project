
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getStudents,
  deleteStudent,
} from "../services/student.service";

function Students() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);

      setStudents((prevStudents) =>
        prevStudents.filter((student) => student._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Students
        </h1>

        <Link
          to="/students/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Student
        </Link>
      </div>

      {error && (
        <p className="text-red-500 mb-3">{error}</p>
      )}

      <p>Total Students: {students.length}</p>

      <div className="mt-4">
        {students.map((student) => (
          <div
            key={student._id}
            className="border p-4 mb-3 rounded-lg"
          >
            <h2 className="font-bold">{student.name}</h2>
            <p>{student.email}</p>
            <p>{student.rollNumber}</p>
            <p>{student.branch}</p>

            <div className="flex gap-4 mt-2">
              <Link
                to={`/students/edit/${student._id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(student._id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;
