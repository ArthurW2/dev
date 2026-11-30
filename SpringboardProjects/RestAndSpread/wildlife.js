/* Task 1: Track Animal Sightings */
// TODO: Write a function with rest parameters to print sightings of different animals within the sanctuary. This function should accept an arbitrary number of animal names.
function printSightings(...animals) {
	animals.forEach(animal => {
		console.log(animal);
	})
}

/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];
// TODO: You are given two arrays of habitat names. Use the spread operator to combine them into a comprehensive list of protected areas within the sanctuary.
const forestSavannahHabitats = [...forestHabitats, ...savannahHabitats]
printSightings(forestSavannahHabitats);

/* Task 3: Update Conservation Status */
const rhinoStatus = {
	population: 500,
	status: "Endangered"
};
// TODO: You are given an object representing an animal's conservation status. Use the spread operator to update this status with new information, such as an increase in population or a change in habitat.

const updatedRhinoStatus = {
    ...rhinoStatus,
    population: 750,
    habitat: "Protected Reserve"
};

console.log(updatedRhinoStatus);

/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
	name: "Leo",
	age: 5,
	species: "Lion"
};
// TODO: Duplicate an animal profile object using a shallow copy. Add genetic diversity information using the `genetics` property to this copy. Observe and explain how changes to nested properties affect both the original and the copied object.
/*
 * Observations:
 * TODO: Explain here.
 * 	the copy shares all properties but overwrites and adds any defined within the copy
 */
const lionCopy = {
    ...lionProfile,
    genetics: {
        diversity: "High",
        lineage: "African Lion"
    }
};

console.log(lionProfile);
console.log(lionCopy);

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
	waterQuality: "Good",
	foodSupply: {
		herbivores: "Abundant",
		carnivores: "Sufficient"
	}
};
// TODO: You are given an object with a nested structure detailing the ecosystem's health, including water quality and food supply. Perform a shallow copy and modify a nested property. Observe and explain how changes to nested properties affect both the original and the copied object.
/*
 * Observations:
 * TODO: Explain here.
 * same as before, any arguments not defined in the copy will carry over, any new definitions or changes will be added to the object where it is defined
 */
const ecosystemHealthCopy = {
	...ecosystemHealth,
	foodSupply: {
		 ...ecosystemHealth.foodSupply,
		carnivores: "Abundant"
	}
}
console.log(ecosystemHealth);
console.log(ecosystemHealthCopy);
