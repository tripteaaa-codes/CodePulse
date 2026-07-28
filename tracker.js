const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data", "sessions.json");

function readSessions() {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function saveSessions(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
    readSessions,
    saveSessions
};