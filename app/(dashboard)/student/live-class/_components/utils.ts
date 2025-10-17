import { format, isToday, isTomorrow } from "date-fns";

export const formatTime = (date: Date) => format(date, "h:mm a");

export const formatDate = (date: Date) => {
  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  return format(date, "MMM d, yyyy");
};

export const getPlatformColor = (platform: string) => {
  switch (platform) {
    case "zoom":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "google-meet":
      return "bg-green-100 text-green-800 border-green-200";
    case "microsoft-teams":
      return "bg-purple-100 text-purple-800 border-purple-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case "zoom":
      return "🔷";
    case "google-meet":
      return "🟢";
    case "microsoft-teams":
      return "🟣";
    default:
      return "🎥";
  }
};
