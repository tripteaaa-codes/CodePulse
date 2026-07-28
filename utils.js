function formatMinutes(minutes) {
    const totalSeconds = Math.round(minutes * 60);

    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    let result = "";

    if (hrs > 0) result += `${hrs}h `;
    if (mins > 0) result += `${mins}m `;
    if (secs > 0 || result === "") result += `${secs}s`;

    return result.trim();
}

function isToday(timestamp) {
    const today = new Date();
    const date = new Date(timestamp);

    return (
        today.getDate() === date.getDate() &&
        today.getMonth() === date.getMonth() &&
        today.getFullYear() === date.getFullYear()
    );
}

function isThisWeek(timestamp) {
    const now = new Date();
    const date = new Date(timestamp);

    const diff = now - date;
    const days = diff / (1000 * 60 * 60 * 24);

    return days <= 7;
}

module.exports = {
    formatMinutes,
    isToday,
    isThisWeek
};