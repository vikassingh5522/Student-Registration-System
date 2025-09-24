import React, { useState, useEffect } from "react";
import { required, minLength } from "../../utils/validations";

export default function CourseTypeForm({ onSubmit, initial = { name: "" }, submitLabel = "Add" }) {
  const [name, setName] = useState(initial.name || "");
  const [errors, setErrors] = useState({});

  // Only update when `initial.name` actually changes
  useEffect(() => {
    setName(initial.name || "");
    setErrors({});
  }, [initial.name]);

  function validate() {
    const e = {};
    const r1 = required(name);
    if (r1) e.name = r1;
    const r2 = minLength(name, 2);
    if (r2) e.name = r2;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(name.trim());
    setName(""); // reset after submit
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label className="block text-sm font-medium text-gray-700">Course Type</label>
        <input
          className="mt-1 block w-full border rounded px-3 py-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Individual"
        />
        {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
      </div>
      <div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">{submitLabel}</button>
      </div>
    </form>
  );
}
