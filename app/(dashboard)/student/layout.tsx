"use client";

import React from "react";
import StudentSidebar from "./_components/common/student-sidebar";
import StudentTopBar from "./_components/common/student-top-bar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentTopBar onMenuClick={openSidebar} />
      <div className="flex pt-14">
        <StudentSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <div className="flex-1 md:ml-64">
          <main className="h-[calc(100vh-56px)] overflow-y-auto p-4 md:p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
