const path = require("path");
const chalk = require("chalk").default;

const { readSessions, saveSessions } = require("./tracker");
const { formatMinutes, isToday, isThisWeek } = require("./utils");
const { start } = require("repl");

const command = process.argv[2];

const autoProject = path.basename(process.cwd());
const project = process.argv[3] || autoProject;

if (command === "start") {
    const sessions = readSessions();

    sessions.push({
        project,
        start: Date.now(),
        end: null
    });

    saveSessions(sessions);

    console.log(chalk.green(`Started tracking: ${project}`));
}

else if (command === "stop") {
    const sessions = readSessions();

    const active = [...sessions].reverse().find(s => s.end === null);

    if (!active) {
        return console.log(chalk.red("✖ No active session found"));
    }

    active.end = Date.now();

    saveSessions(sessions);

    const minutes = (active.end - active.start) / 60000;

    console.log(chalk.yellow(`⏹ Stopped: ${active.project}`));
    console.log(chalk.cyan(`⏱ Duration: ${formatMinutes(minutes)}`));
}

else if (command === "stats") {
    const sessions = readSessions();
    const totals = {};

    sessions.forEach(s => {
        if (s.end) {
            const mins = (s.end - s.start) / 60000;
            totals[s.project] = (totals[s.project] || 0) + mins;
        }
    });

    console.log(chalk.blue("\n📊 Total Coding Stats\n"));

    for (const project in totals) {
        console.log(
            `${chalk.green(project)} → ${chalk.yellow(formatMinutes(totals[project]))}`
        );
    }
}

else if (command === "daily") {
    const sessions = readSessions();

    let total = 0;

    sessions.forEach(s => {
        if (s.end && isToday(s.start)) {
            total += (s.end - s.start) / 60000;
        }
    });

    console.log(chalk.magenta("\n📅 Today's Report"));
    console.log(chalk.cyan(`Total coding time: ${formatMinutes(total)}`));
}

else if (command === "weekly") {
    const sessions = readSessions();
    const totals = {};

    sessions.forEach(s => {
        if (s.end && isThisWeek(s.start)) {
            const mins = (s.end - s.start) / 60000;
            totals[s.project] = (totals[s.project] || 0) + mins;
        }
    });

    let topProject = null;
    let max = 0;

    for (const project in totals) {
        if (totals[project] > max) {
            max = totals[project];
            topProject = project;
        }
    }

    console.log(chalk.blue("\n🏆 Weekly Report"));

    if (topProject) {
        console.log(
            `${chalk.green("Top Project:")} ${topProject}`
        );
        console.log(
            `${chalk.yellow("Time Spent:")} ${formatMinutes(max)}`
        );
    } else {
        console.log(chalk.red("No activity this week"));
    }
}

else {
    console.log(`
${chalk.blue("Mini WakaTime Commands")}

node app.js start [project]
node app.js stop
node app.js stats
node app.js daily
node app.js weekly

If project is omitted, the current folder name is used automatically.
`);
}