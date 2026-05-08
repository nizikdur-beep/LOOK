const userAddForm = document.querySelector("#userAdd");
const usernameInput = document.querySelector("#usernameInput");
const telephoneInput = document.querySelector("#telephoneInput");
const customersList = document.querySelector(".customers-list");
const userHeader = document.querySelector("#userHeader");
const clientIdSpan = document.querySelector("#clientId");
const foodsForm = document.querySelector("#foodsForm");
const foodsSelect = document.querySelector("#foodsSelect");
const foodsCount = document.querySelector("#foodsCount");
const ordersList = document.querySelector(".orders-list");
let currentUser = null;

function renderFoods() {
	db.foods.forEach(food => {
		const option = document.createElement("option");
		option.value = food.name;
		option.textContent = food.name;
		foodsSelect.appendChild(option);
	});
}

renderFoods();

userAddForm.addEventListener("submit", function (e) {
	e.preventDefault();

	const username = usernameInput.value.trim();
	const phone = telephoneInput.value.trim();

	if (!username || !phone) return;

	const newUser = {
		id: generateId(),
		name: username,
		phone: phone,
		orders: []
	};

	db.users.push(newUser);

	renderUsers();

	userAddForm.reset();
});

function renderUsers() {
	customersList.innerHTML = "";

	db.users.forEach(user => {
		const li = document.createElement("li");
		li.className = "customer-item";

		li.innerHTML = `
			<span class="customer-name">${user.name}</span>
			<a class="customer-phone" href="tel:${user.phone}">
				${user.phone}
			</a>
		`;

		li.addEventListener("click", () => {
			selectUser(user);
		});

		customersList.appendChild(li);
	});
}


function selectUser(user) {
	currentUser = user;

	userHeader.textContent = user.name;
	clientIdSpan.textContent = user.id;

	renderOrders();
}


foodsForm.addEventListener("submit", function (e) {
	e.preventDefault();

	if (!currentUser) {
		alert("Avval client tanla!");
		return;
	}

	const foodName = foodsSelect.value;
	const count = foodsCount.value;

	const food = db.foods.find(f => f.name === foodName);

	const newOrder = {
		id: generateId(),
		name: food.name,
		img: food.img,
		count: count
	};

	currentUser.orders.push(newOrder);

	renderOrders();

	foodsForm.reset();
});

function renderOrders() {
	ordersList.innerHTML = "";

	if (!currentUser) return;

	currentUser.orders.forEach(order => {
		const li = document.createElement("li");
		li.className = "order-item";

		li.innerHTML = `
			<img src="${order.img}">
			<div>
				<span class="order-name">${order.name}</span>
				<span class="order-count">${order.count}</span>
			</div>
		`;

		ordersList.appendChild(li);
	});
}