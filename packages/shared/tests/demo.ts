import {
  filterCollection,
  sortCollection,
  linearSearch,
  binarySearch,
  countBy,
  sumValues,
  getMaximum,
  getMinimum,
  calculateAverage,
  validateCandidate
} from "../index";

import type { Candidate } from "../types";

const candidates: Candidate[] = [
  {
    id: "1",
    fullName: "Laura Gómez",
    email: "laura@example.com",
    phone: "+34600111222",
    country: "Spain",
    yearsExperience: 8,
    industry: "technology",
    englishLevel: "advanced",
    availability: "immediate",
    dataPolicyAccepted: true
  },
  {
    id: "2",
    fullName: "Carlos Pérez",
    email: "carlos@example.com",
    phone: "+13055550123",
    country: "USA",
    yearsExperience: 4,
    industry: "retail",
    englishLevel: "intermediate",
    availability: "one-month",
    dataPolicyAccepted: true
  },
  {
    id: "3",
    fullName: "Ana Torres",
    email: "ana@example.com",
    phone: "+34600999888",
    country: "Spain",
    yearsExperience: 12,
    industry: "technology",
    englishLevel: "native",
    availability: "immediate",
    dataPolicyAccepted: false
  }
];

console.log("Candidates with more than 5 years:");
console.log(filterCollection(candidates, candidate => candidate.yearsExperience > 5));

console.log("Candidates sorted by experience:");
console.log(sortCollection(candidates, "yearsExperience", "desc"));

console.log("Linear search for Laura:");
console.log(linearSearch(["Laura", "Carlos", "Ana"], "Laura"));

console.log("Binary search for 8:");
console.log(binarySearch([2, 4, 6, 8, 10, 12], 8));

console.log("Candidates by industry:");
console.log(countBy(candidates, candidate => candidate.industry));

console.log("Experience statistics:");
console.log({
  sum: sumValues([8, 4, 12]),
  maximum: getMaximum([8, 4, 12]),
  minimum: getMinimum([8, 4, 12]),
  average: calculateAverage([8, 4, 12])
});

console.log("Candidate validation:");
console.log(candidates.map(candidate => ({
  name: candidate.fullName,
  valid: validateCandidate(candidate)
})));
