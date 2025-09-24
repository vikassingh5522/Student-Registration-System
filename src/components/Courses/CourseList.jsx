import React, { useState } from "react";
import CourseForm from "./CourseForm";

export default function CourseList({ courses, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);

  return (
    <div className="space-y-4">
      {/* Add Course */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Add Course</h3>
        <CourseForm
          key="add-form" // ensures React treats it as a separate instance
          onSubmit={(name) => onAdd(name)}
          submitLabel="Create"
        />
      </div>

      {/* Existing Courses */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Existing Courses</h3>
        {courses.length === 0 && <div className="text-gray-500">No courses yet.</div>}
        <ul className="space-y-2">
          {courses.map(c => (
            <li key={c.id} className="flex items-center justify-between border p-2 rounded">
              {editingId === c.id ? (
                <div className="flex-1">
                  <CourseForm
                    key={`edit-${c.id}`} // remount form when editing
                    initial={c}
                    submitLabel="Save"
                    onSubmit={(name) => { onUpdate(c.id, name); setEditingId(null); }}
                  />
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.id}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(c.id)} className="px-2 py-1 text-sm border rounded">Edit</button>
                    <button onClick={() => onDelete(c.id)} className="px-2 py-1 text-sm bg-red-500 text-white rounded">Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
