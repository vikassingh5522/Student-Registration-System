import React, { useState } from "react";

export default function RegistrationForm({ offerings, courses, courseTypes, onRegister, filterTypeId, setFilterTypeId }) {
  const [offeringId, setOfferingId] = useState(offerings[0]?.id || "");
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [error, setError] = useState(null);

  const lookupCourse = (id) => courses.find(c => c.id === id)?.name || "—";
  const lookupType = (id) => courseTypes.find(t => t.id === id)?.name || "—";

  const filteredOfferings = filterTypeId ? offerings.filter(o => o.courseTypeId === filterTypeId) : offerings;

  function handleSubmit(e) {
    e.preventDefault();
    if (!offeringId) { setError("Select an offering."); return; }
    if (!studentName.trim()) { setError("Enter student name."); return; }
    if (!studentEmail.trim()) { setError("Enter student email."); return; }
    onRegister(offeringId, studentName.trim(), studentEmail.trim());
    setStudentName("");
    setStudentEmail("");
    setError(null);
  }

  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-700">Filter by Course Type</label>
          <select value={filterTypeId || ""} onChange={e => setFilterTypeId(e.target.value || null)} className="mt-1 block w-full border rounded px-3 py-2">
            <option value="">All</option>
            {courseTypes.map(ct => <option key={ct.id} value={ct.id}>{ct.name}</option>)}
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-sm text-gray-700">Offering</label>
          <select value={offeringId} onChange={e => setOfferingId(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2">
            <option value="">Select an offering</option>
            {filteredOfferings.map(o => (
              <option key={o.id} value={o.id}>
                {lookupType(o.courseTypeId)} - {lookupCourse(o.courseId)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Student Name</label>
          <input value={studentName} onChange={e => setStudentName(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm text-gray-700">Student Email</label>
          <input value={studentEmail} onChange={e => setStudentEmail(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>

        {error && <div className="text-red-600">{error}</div>}

        <div className="md:col-span-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">Register Student</button>
        </div>
      </form>
    </div>
  );
}
