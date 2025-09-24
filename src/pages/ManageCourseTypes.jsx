import React from "react";
import CourseTypeList from "../components/CourseTypes/CourseTypeList";

export default function ManageCourseTypes({ courseTypes, addCourseType, updateCourseType, deleteCourseType }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Manage Course Types</h2>
      <CourseTypeList
        courseTypes={courseTypes}
        onAdd={addCourseType}
        onUpdate={updateCourseType}
        onDelete={deleteCourseType}
      />
    </div>
  );
}
