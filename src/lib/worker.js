import {
    compareAnimals,
    getAnimalCategories,
    getHabitatTypes,
    removeAnimalsWithNoVotes,
    calculateTotalVotes,
} from "../lib/utils.js";
onmessage = async (e) => {
  const resAnimals = await fetch(e.data.urls.animals);
  const animalsJson = await resAnimals.json();
  const resPrevAnimals = await fetch(e.data.urls.prevAnimals);
  const prevAnimalsJson = await resPrevAnimals.json();
  const resPrevPrevAnimals = await fetch(e.data.urls.prevPrevAnimals);
  const prevPrevAnimalsJson = await resPrevPrevAnimals.json();
  
  let animals = structuredClone(animalsJson)
  let animalsWithVotes = [];
  let prevanimals = structuredClone(prevAnimalsJson);
  let prevPrevAnimals = structuredClone(prevPrevAnimalsJson);
  let animalCategories = [];
  let habitatTypes = [];
  let totalAnimalCount = 0;
  let totalVotes = 0;
  const totalPeople = e.data.totalPeople;
  const prevTotalPeople = e.data.prevTotalPeople;
  const prevPrevTotalPeople = e.data.prevPrevTotalPeople;

  try {
    animalsWithVotes = removeAnimalsWithNoVotes(animals);
    animalCategories = getAnimalCategories(animals);
    habitatTypes = getHabitatTypes(animals);
    prevPrevAnimals.sort(compareAnimals);
    prevPrevAnimals.forEach((animal, index) => {
      animal.rank = index + 1;
    });
    const prevAnimalMap = new Map();
    prevanimals.sort(compareAnimals);
    prevanimals.forEach((animal, index) => {
      animal.rank = index + 1;
      prevAnimalMap.set(animal.name, animal)
      const prevPrevAnimalLookup = prevPrevAnimals.find(
        (prevPrevAnimal) => prevPrevAnimal.name === animal.name,
      );
      if (prevPrevAnimalLookup?.votes == 0) {
        animal.rankDifference = undefined;
        animal.voteDifference = undefined;
        animal.prevVotes = undefined;
      } else {
        animal.rankDifference = prevPrevAnimalLookup?.rank - animal.rank;
        animal.voteDifference = animal.votes - prevPrevAnimalLookup?.votes;
        animal.prevVotes = prevPrevAnimalLookup?.votes;
        animal.percentageVoteDifference =
          (animal.votes / prevTotalPeople) * 100 -
          (animal.prevVotes / prevPrevTotalPeople) * 100;
      }
    });

    animals.sort(compareAnimals);
    animals.forEach((animal, index) => {
      animal.rank = index + 1;
      const prevAnimalLookup = prevAnimalMap.get(animal.name)
      if (prevAnimalLookup?.votes == 0) {
        animal.rankDifference = undefined;
        animal.voteDifference = undefined;
        animal.prevVotes = undefined;
      } else {
        animal.rankDifference = prevAnimalLookup?.rank - animal.rank;
        animal.voteDifference = animal.votes - prevAnimalLookup?.votes;
        animal.prevVotes = prevAnimalLookup?.votes;
        animal.percentageVoteDifference =
          (animal.votes / totalPeople) * 100 -
          (animal.prevVotes / prevTotalPeople) * 100;
      }
    });
    totalAnimalCount = animals.length;
    totalVotes = calculateTotalVotes(animals);
  } catch (err) {
    console.error("Failed to load animal data:", err);
    throw Error("Failed to load animal data:", err)
  }
  const result = {
    animals: animals,
    prevAnimals: prevanimals,
    prevPrevAnimals: prevPrevAnimals,
    animalsWithVotes: animalsWithVotes,
    animalCategories: animalCategories,
    habitatTypes: habitatTypes,
    totalAnimalCount: totalAnimalCount,
    totalVotes: totalVotes,
  };
  postMessage(result);
};
