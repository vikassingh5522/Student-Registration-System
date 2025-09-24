import React, { useState } from "react";
import RegistrationForm from "../components/Registrations/RegistrationForm";
import RegistrationList from "../components/Registrations/RegistrationList";

export default function StudentRegistrations({ offerings, courses, courseTypes, registrations, registerStudent, deleteRegistration }) {
  const [filterTypeId, setFilterTypeId] = useState(null);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Student Registrations</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RegistrationForm
          offerings={offerings}
          courses={courses}
          courseTypes={courseTypes}
          onRegister={registerStudent}
          filterTypeId={filterTypeId}
          setFilterTypeId={setFilterTypeId}
        />
        <div>
          <h3 className="mb-2 font-semibold">Registered Students</h3>
          <RegistrationList
            registrations={registrations}
            offerings={offerings}
            courses={courses}
            courseTypes={courseTypes}
            onDelete={deleteRegistration}
          />
        </div>
      </div>
    </div>
  );
}
