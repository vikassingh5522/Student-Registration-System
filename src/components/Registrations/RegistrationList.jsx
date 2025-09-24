import React from "react";

export default function RegistrationList({ registrations, offerings, courses, courseTypes, onDelete }) {
  const lookupOffering = (id) => offerings.find(o => o.id === id);
  const lookupCourse = (id) => courses.find(c => c.id === id)?.name || "—";
  const lookupType = (id) => courseTypes.find(t => t.id === id)?.name || "—";

  if (registrations.length === 0) {
    return <div className="bg-white p-4 rounded shadow">No registrations yet.</div>;
  }

  // group by offering for nicer display
  const byOffering = registrations.reduce((acc, r) => {
    acc[r.offeringId] = acc[r.offeringId] || [];
    acc[r.offeringId].push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.entries(byOffering).map(([offeringId, regs]) => {
        const o = lookupOffering(offeringId);
        if (!o) return null;
        return (
          <div key={offeringId} className="bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{lookupType(o.courseTypeId)} - {lookupCourse(o.courseId)}</div>
                <div className="text-xs text-gray-500">Offering: {offeringId}</div>
              </div>
              <div className="text-sm text-gray-600">{regs.length} registered</div>
            </div>
            <div className="mt-3">
              <ul className="space-y-2">
                {regs.map(r => (
                  <li key={r.id} className="flex items-center justify-between border p-2 rounded">
                    <div>
                      <div className="font-medium">{r.studentName}</div>
                      <div className="text-xs text-gray-500">{r.studentEmail}</div>
                    </div>
                    <div>
                      <button onClick={() => onDelete(r.id)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
