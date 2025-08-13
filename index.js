const fs = require('fs'); // Importing the File System module

// Read JSON file and parse it into a JavaScript array of objects
const tigers = JSON.parse(fs.readFileSync('tigers.json', 'utf8'));

// Object to store count of tigers alive in each year
let yearCount = {};

// Counting tigers alive for each year (death year excluded because they are not alive in that year and no specific date is given)
tigers.forEach(({ birthYear, deathYear }) => {
  for (let year = birthYear; year < deathYear; year++) {
    yearCount[year] = (yearCount[year] || 0) + 1;
  }
});

// Finding the maximum number of tigers alive in any year
let maxAlive = Math.max(...Object.values(yearCount));

// Finding all years where the maximum number of tigers were alive
let years = Object.keys(yearCount).filter(y => yearCount[y] === maxAlive).map(Number);

// Output of my code that shows the maximum number of tigers alive and the corresponding years
console.log("Max tigers alive:", maxAlive);
console.log("Year(s):", years);