import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";

import Navbar from "./components/Layout/Navbar";
import Home from "./pages/Home";
import ManageCourseTypes from "./pages/ManageCourseTypes";
import ManageCourses from "./pages/ManageCourses";
import ManageOfferings from "./pages/ManageOfferings";
import StudentRegistrations from "./pages/StudentRegistrations";

function App() {
  // root state persisted in localStorage
  const [courseTypes, setCourseTypes] = useLocalStorage("courseTypes", [
    { id: "ct-1", name: "Individual" },
    { id: "ct-2", name: "Group" }
  ]);
  const [courses, setCourses] = useLocalStorage("courses", [
    { id: "c-1", name: "English" },
    { id: "c-2", name: "Hindi" }
  ]);
  const [offerings, setOfferings] = useLocalStorage("offerings", [
    { id: "o-1", courseId: "c-1", courseTypeId: "ct-1" },
    { id: "o-2", courseId: "c-2", courseTypeId: "ct-2" }
  ]);
  const [registrations, setRegistrations] = useLocalStorage("registrations", [
    // { id: 'r-1', offeringId: 'o-1', studentName: 'A', studentEmail: 'a@test.com' }
  ]);

  // helpers
  const genId = (prefix = "") => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;

  // Course Types CRUD
  const addCourseType = (name) => {
    setCourseTypes(prev => [...prev, { id: genId("ct-"), name }]);
  };
  const updateCourseType = (id, name) => {
    setCourseTypes(prev => prev.map(ct => ct.id === id ? { ...ct, name } : ct));
  };
  const deleteCourseType = (id) => {
    // also remove offerings that reference it and registrations for those offerings
    const affectedOfferings = offerings.filter(o => o.courseTypeId === id).map(o => o.id);
    setOfferings(prev => prev.filter(o => o.courseTypeId !== id));
    setRegistrations(prev => prev.filter(r => !affectedOfferings.includes(r.offeringId)));
    setCourseTypes(prev => prev.filter(ct => ct.id !== id));
  };

  // Courses CRUD
  const addCourse = (name) => {
    setCourses(prev => [...prev, { id: genId("c-"), name }]);
  };
  const updateCourse = (id, name) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, name } : c));
  };
  const deleteCourse = (id) => {
    const affectedOfferings = offerings.filter(o => o.courseId === id).map(o => o.id);
    setOfferings(prev => prev.filter(o => o.courseId !== id));
    setRegistrations(prev => prev.filter(r => !affectedOfferings.includes(r.offeringId)));
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  // Offerings CRUD
  const addOffering = (courseId, courseTypeId) => {
    // avoid duplicates (same courseId + courseTypeId)
    const exists = offerings.some(o => o.courseId === courseId && o.courseTypeId === courseTypeId);
    if (exists) return { error: "This offering already exists." };
    const newOff = { id: genId("o-"), courseId, courseTypeId };
    setOfferings(prev => [...prev, newOff]);
    return { ok: true };
  };
  const updateOffering = (id, courseId, courseTypeId) => {
    setOfferings(prev => prev.map(o => o.id === id ? { ...o, courseId, courseTypeId } : o));
  };
  const deleteOffering = (id) => {
    setOfferings(prev => prev.filter(o => o.id !== id));
    setRegistrations(prev => prev.filter(r => r.offeringId !== id));
  };

  // Registrations
  const registerStudent = (offeringId, studentName, studentEmail) => {
    const newReg = { id: genId("r-"), offeringId, studentName, studentEmail };
    setRegistrations(prev => [...prev, newReg]);
  };
  const deleteRegistration = (id) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home courses={courses} courseTypes={courseTypes} offerings={offerings} registrations={registrations} />} />
          <Route path="/course-types" element={
            <ManageCourseTypes
              courseTypes={courseTypes}
              addCourseType={addCourseType}
              updateCourseType={updateCourseType}
              deleteCourseType={deleteCourseType}
            />
          } />
          <Route path="/courses" element={
            <ManageCourses
              courses={courses}
              addCourse={addCourse}
              updateCourse={updateCourse}
              deleteCourse={deleteCourse}
            />
          } />
          <Route path="/offerings" element={
            <ManageOfferings
              offerings={offerings}
              courses={courses}
              courseTypes={courseTypes}
              addOffering={addOffering}
              updateOffering={updateOffering}
              deleteOffering={deleteOffering}
            />
          } />
          <Route path="/registrations" element={
            <StudentRegistrations
              offerings={offerings}
              courses={courses}
              courseTypes={courseTypes}
              registrations={registrations}
              registerStudent={registerStudent}
              deleteRegistration={deleteRegistration}
            />
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
