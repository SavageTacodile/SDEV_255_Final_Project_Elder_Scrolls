import { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import type { Course } from "./Course";
import { Routes, Route } from "react-router-dom";
import CourseIndex from "./pages/CourseIndex";
import CourseForm from "./pages/CourseForm";
import CourseDetail from "./pages/CourseDetail";
import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse as removeCourse,
} from "./api";
import type { NewCourse } from "./api";

//removed starter demo courses

export default function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const saveCourse = async (data: NewCourse, id?: number) => {
    try {
      setError("");
      if (id === undefined) {
        const created = await createCourse(data);
        setCourses((prev) => [...prev, created]);
      } else {
        const updated = await updateCourse(id, data);
        setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save the course");
    }
  };

  const deleteCourse = async (id: number) => {
    try {
      setError("");
      await removeCourse(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete the course");
    }
  };

  return (
    <>
      <NavBar />
      <div className="container py-4">
        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <CourseIndex courses={courses} onDelete={deleteCourse} />
              }
            />
            <Route
              path="/courses/new"
              element={<CourseForm courses={courses} onSave={saveCourse} />}
            />
            <Route
              path="/courses/:id"
              element={
                <CourseDetail courses={courses} onDelete={deleteCourse} />
              }
            />
            <Route
              path="/courses/:id/edit"
              element={<CourseForm courses={courses} onSave={saveCourse} />}
            />
          </Routes>
        )}
      </div>
    </>
  );
}
