import React, { useState } from "react";
import CourseTypeForm from "./CourseTypeForm";

export default function CourseTypeList({ courseTypes, onUpdate, onDelete, onAdd }) {
  const [editingId, setEditingId] = useState(null);

  return (
    <div className="space-y-4">
      {/* Add Course Type */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Add Course Type</h3>
        {/* Key ensures the form resets independently */}
        <CourseTypeForm key="add-form" onSubmit={(name) => onAdd(name)} submitLabel="Create" />
      </div>

      {/* Existing Course Types */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Existing Course Types</h3>
        {courseTypes.length === 0 && <div className="text-gray-500">No course types yet.</div>}
        <ul className="space-y-2">
          {courseTypes.map(ct => (
            <li key={ct.id} className="flex items-center justify-between border p-2 rounded">
              {editingId === ct.id ? (
                <div className="flex-1">
                  <CourseTypeForm
                    key={`edit-${ct.id}`} // key forces remount when editing
                    initial={ct}
                    submitLabel="Save"
                    onSubmit={(name) => { onUpdate(ct.id, name); setEditingId(null); }}
                  />
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="font-medium">{ct.name}</div>
                    <div className="text-xs text-gray-500">{ct.id}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(ct.id)} className="px-2 py-1 text-sm border rounded">Edit</button>
                    <button onClick={() => onDelete(ct.id)} className="px-2 py-1 text-sm bg-red-500 text-white rounded">Delete</button>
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
