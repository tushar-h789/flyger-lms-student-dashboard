// app/live-class/page.tsx
"use client";

import { useState, useEffect } from "react";
import UpcomingClassesList from "./_components/UpcomingClassesList";
import ClassDetails from "./_components/ClassDetails";
import EmptyState from "./_components/EmptyState";
import { LiveClass, mockClasses } from "./_components/data";

export default function LiveClassPage() {
  const [selectedClass, setSelectedClass] = useState<LiveClass | null>(null);
  const [upcomingClasses, setUpcomingClasses] = useState<LiveClass[]>([]);
  const [pastClasses, setPastClasses] = useState<LiveClass[]>([]);

  useEffect(() => {
    const now = new Date();
    const upcoming = mockClasses.filter((cls) => cls.startTime > now);
    const past = mockClasses.filter((cls) => cls.startTime <= now);

    setUpcomingClasses(upcoming);
    setPastClasses(past);

    // Auto-select the next upcoming class
    if (upcoming.length > 0) {
      setSelectedClass(upcoming[0]);
    }
  }, []);

  const handleJoinClass = (classItem: LiveClass) => {
    if (classItem.isLive || classItem.startTime <= new Date()) {
      window.open(classItem.meetingLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen  py-8">
      <div className=" mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="md:text-4xl text-2xl font-bold text-gray-900 mb-4">
            Live Classes
          </h1>
          <p className="md:text-xl  text-gray-600 ">
            Join interactive live sessions with expert instructors and fellow
            students
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="lg:col-span-1 space-y-6">
            <UpcomingClassesList
              classes={upcomingClasses}
              selectedClassId={selectedClass?.id}
              onSelect={setSelectedClass}
            />
          </div>

          <div className="lg:col-span-2">
            {selectedClass ? (
              <ClassDetails
                classItem={selectedClass}
                onJoin={handleJoinClass}
              />
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
