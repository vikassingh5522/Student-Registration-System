import React from "react";
import OfferingList from "../components/Offerings/OfferingList";

export default function ManageOfferings({ offerings, courses, courseTypes, addOffering, updateOffering, deleteOffering }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Manage Offerings</h2>
      <OfferingList
        offerings={offerings}
        courses={courses}
        courseTypes={courseTypes}
        addOffering={addOffering}
        updateOffering={updateOffering}
        deleteOffering={deleteOffering}
      />
    </div>
  );
}
