import { RaceResultsService } from "./service/RaceResultsService.js";

// Initialize RaceResults
const raceResultService = new RaceResultsService();

// Load results from file
raceResultService.loadFromFile("./data/raceScores.json");

const time1 = raceResultService.getTimeForParticipant("participant1", "swim");
console.log(`Time for participant1 in swimming: ${time1 ? time1.toString() : "Not found"}`);
 const time2 = raceResultService.getTimeForParticipant("participant2", "swim");
console.log(`Time for participant2 in swimming: ${time2 ? time2.toString() : "Not found"}`);

const totalTimeP1 = raceResultService.getTotalTimeForParticipant("participant1");
console.log(`Total time for participant1: ${totalTimeP1 ? totalTimeP1.toString() : "Not found"}`);
