import React from "react";
import { BookOpenIcon, UserGroupIcon, ClipboardDocumentListIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

const stats = [
  { name: "Courses", valueKey: "courses", icon: BookOpenIcon, color: "bg-blue-100 text-blue-600" },
  { name: "Course Types", valueKey: "courseTypes", icon: ClipboardDocumentListIcon, color: "bg-green-100 text-green-600" },
  { name: "Offerings", valueKey: "offerings", icon: AcademicCapIcon, color: "bg-purple-100 text-purple-600" },
  { name: "Registrations", valueKey: "registrations", icon: UserGroupIcon, color: "bg-pink-100 text-pink-600" },
];

export default function Home({ courses, courseTypes, offerings, registrations }) {
  const data = {
    courses: courses.length,
    courseTypes: courseTypes.length,
    offerings: offerings.length,
    registrations: registrations.length,
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.name}
          className="bg-white shadow rounded-xl p-6 flex items-center space-x-4 hover:shadow-lg transition"
        >
          <div className={`w-12 h-12 flex items-center justify-center rounded-full ${item.color}`}>
            <item.icon className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">{data[item.valueKey]}</div>
            <div className="text-gray-600">{item.name}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
