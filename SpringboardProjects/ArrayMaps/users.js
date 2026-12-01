const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];

console.log(users.map(function(user) {
	let retArr = {fullName: user.firstName + ' ' + user.lastName};
	if(user.points > 100) {
		retArr["membershipStatus"] = "Premium";
	} else {
		retArr["membershipStatus"] = "Standard";
	}
	return retArr;
}));