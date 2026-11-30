/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. Utilize shorthand property names to simplify your code.

const name= "Arthur";
const age= "35";
const studyField= "CompSci";

const participant = {
    name,
    age,
    studyField
}


/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the participant's details using `this` and a template string.
const participantCopy = {
    ...participant,
    displayInfo() {
        console.log(`${this.name}, ${this.age}, ${this.studyField}`);
    }
};

participantCopy.displayInfo();

/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.
/*
 * Observations:
 * TODO: Explain here.
 *  Arrow functions don't have the same binding, so 'this' isn't the same passed through object
 *  to make this work we'd have to self reference the participantCopyArrowObject
 */
const participantCopyArrow = {
    ...participant,
    displayInfo: () => {
        console.log(`${this.name}, ${this.age}, ${this.studyField}`);
    }
};

participantCopyArrow.displayInfo();

const participantCopyArrow2 = {
    ...participant,
    displayInfo: () => {
        console.log(`${participantCopyArrow2.name}, ${participantCopyArrow2.age}, ${participantCopyArrow2.studyField}`);
    }
};

participantCopyArrow2.displayInfo();

/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments alongside an object and returns a new object with that property dynamically set.
function updateParticipantInfo(propertyName, propertyValue, rest) {
    let newProperties =  {
        [propertyName]:  propertyValue,
        ...rest
    }
    console.log(newProperties);
}


updateParticipantInfo(participant, "age", 35);