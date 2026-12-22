
const STORAGE_KEY = "fitquest_activities";

export function getActivities() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const activities = stored ? JSON.parse(stored) : [];

    return Array.isArray(activities) ? activities : [];
  } catch {
    return [];
  }
}

export function saveActivities(activities) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(activities)
  );
}

export function getTodayDate() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
