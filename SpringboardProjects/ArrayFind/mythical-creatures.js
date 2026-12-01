const mythicalCreatures = [
	{name: "Dragon", type: "Fire", lastSeen: "Volcano Valley"},
	{name: "Mermaid", type: "Water", lastSeen: "Coral Caves"},
	{name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest"},
	{name: "Griffin", type: "Air", lastSeen: "Highwind Mountains"},
	{name: "Kraken", type: "Water", lastSeen: "Abyssal Depths"}
];

console.log(mythicalCreatures.find(function(value) {
	return value.type === "Water";
}).name)

console.log(mythicalCreatures.findIndex(function(value,index) {
	return value.name === "Griffin" ? index : null;
}))

console.log(mythicalCreatures.find(function(value) {
	return value.lastSeen === "Enchanted Forest";
}))