    import React from "react";
import CourseList from "../components/Courses/CourseList";

export default function ManageCourses({ courses, addCourse, updateCourse, deleteCourse }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Manage Courses</h2>
      <CourseList
        courses={courses}
        onAdd={addCourse}
        onUpdate={updateCourse}
        onDelete={deleteCourse}
      />
    </div>
  );
}
