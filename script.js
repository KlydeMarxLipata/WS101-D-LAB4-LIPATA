const team = [
  {
    name: "John",
    position: "Forward",
    gamesPlayed: 10,
    scores: [12, 18, 20, 15, 22]
  },
  {
    name: "Mike",
    position: "Guard",
    gamesPlayed: 12,
    scores: [8, 14, 10, 16, 11]
  },
  {
    name: "Alex",
    position: "Forward",
    gamesPlayed: 8,
    scores: [25, 30, 28, 22]
  }
];

function calculateAverageScore(player) {
  const total = player.scores.reduce((sum, score) => sum + score, 0);
  return total / player.scores.length;
}

function addAverageScores(teamData) {
  return teamData.map(player => ({
    ...player,
    averageScore: calculateAverageScore(player)
  }));
}

function getHighestScoringPlayer(teamData) {
  return teamData.reduce((highest, player) =>
    player.averageScore > highest.averageScore ? player : highest
  );
}

function filterByPosition(teamData, position) {
  return teamData.filter(player => player.position === position);
}

function groupByGamesPlayed(teamData) {
  return {
    low: teamData.filter(p => p.gamesPlayed < 10),
    medium: teamData.filter(p => p.gamesPlayed >= 10 && p.gamesPlayed <= 15),
    high: teamData.filter(p => p.gamesPlayed > 15)
  };
}

function fetchNewPlayerStats() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        name: "Chris",
        position: "Center",
        gamesPlayed: 9,
        scores: [14, 19, 17, 21]
      });
    }, 1000);
  });
}


const teamWithAverages = addAverageScores(team);
console.log("Team with averages:", teamWithAverages);

const topPlayer = getHighestScoringPlayer(teamWithAverages);
console.log("Highest scoring player:", topPlayer);

const forwards = filterByPosition(teamWithAverages, "Forward");
console.log("Forwards:", forwards);

const groupedPlayers = groupByGamesPlayed(teamWithAverages);
console.log("Grouped by games played:", groupedPlayers);

fetchNewPlayerStats().then(newPlayer => {
  console.log("Fetched new player:", newPlayer);
});
