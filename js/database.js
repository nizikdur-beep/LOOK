const db = {
	users: [],
	foods: [
		{ name: "cola", img: "./img/cola.jpeg" },
		{ name: "fanta", img: "./img/fanta.jpeg" },
		{ name: "burger_cheese", img: "./img/burger_cheese.jpeg" },
		{ name: "chicken_wings", img: "./img/chicken_wings.jpeg" },
		{ name: "combo", img: "./img/combo.jpeg" },
		{ name: "spinner", img: "./img/spinner.jpeg" }
	]
};


function generateId() {
	return Date.now();
}