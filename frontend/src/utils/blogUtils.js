/**
 * Estimate reading time in minutes based on ~200 words per minute.
 */
export function getReadingTime(content = "") {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return { words, minutes };
}

/**
 * Format an ISO or MySQL timestamp if present; returns null if absent or invalid.
 */
export function formatBlogDate(dateValue) {
    if (!dateValue) return null;
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}
