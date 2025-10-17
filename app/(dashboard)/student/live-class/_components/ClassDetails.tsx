"use client";

import {
  Calendar,
  Clock,
  ExternalLink,
  Play,
  Users,
  Video,
} from "lucide-react";
import { LiveClass } from "./data";
import { formatDate, formatTime, getPlatformColor } from "./utils";

interface ClassDetailsProps {
  classItem: LiveClass;
  onJoin: (cls: LiveClass) => void;
}

export default function ClassDetails({ classItem, onJoin }: ClassDetailsProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium border ${getPlatformColor(
                  classItem.platform
                )}`}
              >
                {classItem.platform.charAt(0).toUpperCase() +
                  classItem.platform.slice(1)}
              </span>
              {classItem.isLive && (
                <span className="ml-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-500 text-white">
                  <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                  Live Now
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold mb-2">{classItem.title}</h2>
            <p className="text-blue-100 opacity-90">
              with {classItem.instructor}
            </p>
          </div>

          {!classItem.isLive && classItem.startTime > new Date() && (
            <div className="mt-4 sm:mt-0 sm:ml-4 bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-sm opacity-90">Starts in</div>
              <div className="text-xl font-bold">
                {Math.max(
                  0,
                  Math.floor(
                    (classItem.startTime.getTime() - Date.now()) / (60 * 1000)
                  )
                )}{" "}
                min
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center text-gray-700">
              <Calendar className="w-5 h-5 mr-3 text-blue-600" />
              <div>
                <div className="font-medium">
                  {formatDate(classItem.startTime)}
                </div>
                <div className="text-sm text-gray-500">
                  {formatTime(classItem.startTime)}
                </div>
              </div>
            </div>

            <div className="flex items-center text-gray-700">
              <Clock className="w-5 h-5 mr-3 text-green-600" />
              <div>
                <div className="font-medium">{classItem.duration} minutes</div>
                <div className="text-sm text-gray-500">Duration</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center text-gray-700">
              <Users className="w-5 h-5 mr-3 text-purple-600" />
              <div>
                <div className="font-medium">
                  {classItem.participants} students
                </div>
                <div className="text-sm text-gray-500">Registered</div>
              </div>
            </div>

            <div className="flex items-center text-gray-700">
              <Video className="w-5 h-5 mr-3 text-red-600" />
              <div>
                <div className="font-medium">
                  {classItem.platform.charAt(0).toUpperCase() +
                    classItem.platform.slice(1)}
                </div>
                <div className="text-sm text-gray-500">Platform</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            About this class
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {classItem.description}
          </p>
        </div>

        {(classItem.meetingId || classItem.passcode) && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Meeting Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {classItem.meetingId && (
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Meeting ID
                  </label>
                  <div className="font-mono text-gray-900 bg-white px-3 py-2 rounded border">
                    {classItem.meetingId}
                  </div>
                </div>
              )}
              {classItem.passcode && (
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Passcode
                  </label>
                  <div className="font-mono text-gray-900 bg-white px-3 py-2 rounded border">
                    {classItem.passcode}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => onJoin(classItem)}
            disabled={!classItem.isLive && classItem.startTime > new Date()}
            className={`flex-1 inline-flex items-center justify-center px-6 py-4 border border-transparent text-lg font-medium rounded-xl text-white transition-all duration-200 ${
              classItem.isLive || classItem.startTime <= new Date()
                ? "bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            <Play className="w-5 h-5 mr-2" />
            {classItem.isLive
              ? "Join Live Class"
              : classItem.startTime <= new Date()
              ? "Join Recording"
              : "Class Not Started"}
          </button>

          <button
            onClick={() =>
              window.open(
                classItem.meetingLink,
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="inline-flex items-center justify-center px-6 py-4 border border-gray-300 text-lg font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Open Link
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">Quick Tips:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Join 5 minutes early to test your audio and video</li>
            <li>• Use a quiet space with good internet connection</li>
            <li>• Have your questions ready for the Q&A session</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
