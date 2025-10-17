"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gauge,
  BookOpen,
  ListChecks,
  Video,
  Library,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/lib/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Explicit types
type MenuIcon = LucideIcon;

type MenuLink = { href: string; label: string; icon: MenuIcon };

const menuItems: MenuLink[] = [
  { href: "/student", label: "Dashboard", icon: Gauge },
  {
    href: "/student/my-courses",
    label: "My Courses",
    icon: BookOpen,
  },
  {
    href: "/student/my-assessment",
    label: "My Quizzes",
    icon: ListChecks,
  },
  { href: "/student/live-class", label: "Live Classes", icon: Video },
  { href: "/student/e-library", label: "E-Library", icon: Library },
  { href: "/student/my-wishlist", label: "My WishList", icon: Heart },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function StudentSidebar({ isOpen, onClose }: SidebarProps) {
  const { user: userData } = useAuth();
  const pathname = usePathname();
  // const { isAuthenticated, claims } = await getLogtoContext(logtoConfig);
  // console.log("claims", claims);

  return (
    <>
      {/* Mobile Topbar */}
      {/* Mobile top bar removed: control moved to StudentTopBar */}

      {/* Sidebar + Overlay */}
      <div
        className={`fixed inset-0 z-40 flex md:relative md:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-300`}
      >
        {/* Sidebar */}
        <aside
          id="student-sidebar"
          className="h-screen w-64 shrink-0 border-r border-gray-200 bg-white md:translate-x-0 shadow-lg md:shadow-none z-50 md:fixed  md:left-0"
          aria-label="Student navigation"
        >
          <div className="px-4 py-6">
            <div className="flex flex-col justify-center text-center items-center gap-3">
              {/* <div className="h-20 w-20 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-semibold text-xl">
                {userData?.name?.charAt(0)}
              </div> */}
              <Avatar className="h-20 w-20">
                <AvatarImage src={userData?.picture || ""} alt="Student" />
                <AvatarFallback>{userData?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-gray-700 font-medium">
                  {userData?.name}
                </div>
                <div className="text-sm text-gray-400">{userData?.email}</div>
              </div>
            </div>

            <div className="mt-6 h-px bg-gray-200" />

            <nav className="mt-4 space-y-1" role="navigation">
              {menuItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-md px-3 py-3 transition-colors ${
                      active
                        ? "bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 text-indigo-700 font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    onClick={onClose} // close on mobile
                  >
                    <item.icon size={18} className="text-indigo-600" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Overlay (for mobile) */}
        {isOpen && (
          <div
            className="fixed inset-y-0 left-64 right-0 bg-black/40 backdrop-blur-sm md:hidden z-40"
            onClick={onClose}
          />
        )}
      </div>
    </>
  );
}
