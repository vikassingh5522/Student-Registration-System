import React, { useState, useEffect } from "react";

export default function OfferingForm({ courses, courseTypes, initial = {}, onSubmit, submitLabel = "Add" }) {
  const [courseId, setCourseId] = useState(initial.courseId || (courses[0] ? courses[0].id : ""));
  const [courseTypeId, setCourseTypeId] = useState(initial.courseTypeId || (courseTypes[0] ? courseTypes[0].id : ""));
  const [error, setError] = useState(null);

  // Only reset when initial IDs change
  useEffect(() => {
    setCourseId(initial.courseId || (courses[0] ? courses[0].id : ""));
    setCourseTypeId(initial.courseTypeId || (courseTypes[0] ? courseTypes[0].id : ""));
    setError(null);
  }, [initial.courseId, initial.courseTypeId, courses, courseTypes]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!courseId || !courseTypeId) {
      setError("Please select both course and type.");
      return;
    }
    const res = onSubmit(courseId, courseTypeId);
    if (res && res.error) {
      setError(res.error);
    } else {
      setError(null);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm text-gray-700">Course</label>
        <select value={courseId} onChange={e => setCourseId(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2">
          {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm text-gray-700">Course Type</label>
        <select value={courseTypeId} onChange={e => setCourseTypeId(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2">
          {courseTypes.map(ct => <option key={ct.id} value={ct.id}>{ct.name}</option>)}
        </select>
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">{submitLabel}</button>
      </div>
    </form>
  );
}
