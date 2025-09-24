import React, { useState } from "react";
import OfferingForm from "./OfferingForm";

export default function OfferingList({ offerings, courses, courseTypes, addOffering, updateOffering, deleteOffering }) {
  const [editingId, setEditingId] = useState(null);

  const lookupCourse = (id) => courses.find(c => c.id === id)?.name || "—";
  const lookupType = (id) => courseTypes.find(t => t.id === id)?.name || "—";

  return (
    <div className="space-y-4">
      {/* Create Offering */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Create Offering</h3>
        <OfferingForm
          key="add-offering" // key ensures this form instance is separate
          courses={courses}
          courseTypes={courseTypes}
          onSubmit={(cId, tId) => addOffering(cId, tId)}
          submitLabel="Create Offering"
        />
      </div>

      {/* Existing Offerings */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">All Offerings</h3>
        {offerings.length === 0 && <div className="text-gray-500">No offerings yet.</div>}
        <ul className="space-y-2">
          {offerings.map(o => (
            <li key={o.id} className="border p-2 rounded flex items-center justify-between">
              {editingId === o.id ? (
                <div className="flex-1">
                  <OfferingForm
                    key={`edit-${o.id}`} // remount when editing
                    courses={courses}
                    courseTypes={courseTypes}
                    initial={o}
                    onSubmit={(cId, tId) => { updateOffering(o.id, cId, tId); setEditingId(null); }}
                    submitLabel="Save"
                  />
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="font-medium">{lookupType(o.courseTypeId)} - {lookupCourse(o.courseId)}</div>
                    <div className="text-xs text-gray-500">{o.id}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(o.id)} className="px-2 py-1 text-sm border rounded">Edit</button>
                    <button onClick={() => deleteOffering(o.id)} className="px-2 py-1 text-sm bg-red-500 text-white rounded">Delete</button>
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
