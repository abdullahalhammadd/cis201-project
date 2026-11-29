



function showDate() {
	document.getElementById("today").innerHTML = Date();
}



var monthNames = ["January", "February", "March", "April", "May", "June",
	"July", "August", "September", "October", "November", "December"];

var monthDrinks = ["Karak Tea", "Spanish Latte", "Saudi Coffee", "Cappuccino",
	"Iced Latte", "Mint Lemonade", "Cold Brew", "Iced Latte",
	"Pour-over V60", "Cappuccino", "Saudi Coffee", "Spanish Latte"];

function showMonthDrink() {
	var month = new Date().getMonth();
	document.getElementById("monthDrink").innerHTML = "Our drink of the month for " + monthNames[month] + " is <b>" + monthDrinks[month] + "</b>!";
}



function sayHello() {
	var name = prompt("What is your name?", "");

	if (name == null) {
		
		alert("Welcome to Bunn Café!");
	} else if (name == "") {
		alert("You did not write your name, but you are welcome!");
	} else {
		document.getElementById("welcomeTitle").innerHTML = "Welcome to Bunn Café, " + name + "!";
	}
}



var drinkNames = ["Saudi Coffee", "Spanish Latte", "Iced Latte", "Pour-over V60", "Karak Tea"];
var drinkPictures = ["images/arabic-coffee.jpg", "images/latte.jpg", "images/iced-latte.jpg",
	"images/pour-over.jpg", "images/karak-tea.jpg"];

function randomDrink() {
	
	var number = Math.floor(Math.random() * 5);

	document.getElementById("randomResult").innerHTML = "<h3>Try our " + drinkNames[number] + "!</h3>" +
		"<img src='" + drinkPictures[number] + "' alt='" + drinkNames[number] + "' width='320' height='240' />";
}



var allergyShown = false;

function showAllergy() {
	if (allergyShown == false) {
		document.getElementById("allergy").innerHTML = "<div class='box'>" +
			"<h3>Allergy Information</h3>" +
			"<ul>" +
			"<li>Milk drinks have dairy. You can ask for oat milk.</li>" +
			"<li>Croissants, cakes and luqaimat have gluten and eggs.</li>" +
			"<li>Kunafa Cheesecake has pistachio nuts.</li>" +
			"<li>Saudi Coffee and Espresso have no dairy and no gluten.</li>" +
			"</ul>" +
			"</div>";
		document.getElementById("allergyButton").innerHTML = "Hide allergy information";
		allergyShown = true;
	} else {
		document.getElementById("allergy").innerHTML = "";
		document.getElementById("allergyButton").innerHTML = "Show allergy information";
		allergyShown = false;
	}
}



var textSize = 16;

function biggerText() {
	if (textSize < 24) {
		textSize = textSize + 2;
	}
	document.getElementById("story").style.fontSize = textSize + "px";
}

function smallerText() {
	if (textSize > 12) {
		textSize = textSize - 2;
	}
	document.getElementById("story").style.fontSize = textSize + "px";
}



var drinkPrices = {
	"Saudi Coffee": 12,
	"Espresso": 10,
	"Cappuccino": 15,
	"Spanish Latte": 17,
	"Pour-over V60": 22,
	"Karak Tea": 9,
	"Iced Latte": 18,
	"Cold Brew": 18,
	"Mint Lemonade": 14
};

var dessertPrices = {
	"No dessert": 0,
	"Date Cake": 16,
	"Butter Croissant": 9,
	"Kunafa Cheesecake": 22,
	"Luqaimat": 14
};



function calculateTotal() {
	var drink = document.getElementById("drink").value;
	var size = document.getElementById("size").value;
	var quantity = document.getElementById("quantity").value;
	var extra = document.getElementById("extra").value;
	var dessert = document.getElementById("dessert").value;

	if (drink == "Choose a drink") {
		alert("Please choose a drink first.");
		return 0;
	}

	
	var price = drinkPrices[drink];


	if (size == "Large") {
		price = price + 3;
	}


	switch (extra) {
		case "Extra shot":
			price = price + 3;
			break;
		case "Oat milk":
			price = price + 4;
			break;
		case "Vanilla syrup":
			price = price + 2;
			break;
		default:
			price = price + 0;
	}

	var drinksTotal = price * quantity;
	var dessertPrice = dessertPrices[dessert];
	var subtotal = drinksTotal + dessertPrice;

	
	var vat = Math.round(subtotal * 0.15 * 100) / 100;
	var total = Math.round((subtotal + vat) * 100) / 100;


	document.getElementById("summary").innerHTML = "<table>" +
		"<caption>Order Summary</caption>" +
		"<tr><td>" + quantity + " x " + drink + " (" + size + ", " + extra + ")</td><td class='price'>" + drinksTotal + " SR</td></tr>" +
		"<tr><td>" + dessert + "</td><td class='price'>" + dessertPrice + " SR</td></tr>" +
		"<tr><td>Subtotal</td><td class='price'>" + subtotal + " SR</td></tr>" +
		"<tr><td>VAT (15%)</td><td class='price'>" + vat + " SR</td></tr>" +
		"<tr><th>Total</th><th>" + total + " SR</th></tr>" +
		"</table>";

	return total;
}



function placeOrder() {
	var name = document.getElementById("name").value;
	var phone = document.getElementById("phone").value;
	var drink = document.getElementById("drink").value;
	var time = document.getElementById("time").value;

	if (name == "") {
		alert("Please write your name.");
	} else if (phone == "") {
		alert("Please write your phone number.");
	} else if (drink == "Choose a drink") {
		alert("Please choose a drink.");
	} else {
		var total = calculateTotal();
		var orderNumber = Math.floor(Math.random() * 9000) + 1000;

		document.getElementById("orderMessage").innerHTML = "<div class='box'>" +
			"<h3>Thank you " + name + "!</h3>" +
			"<p>Your order number is <b>" + orderNumber + "</b>.</p>" +
			"<p>The total is <b>" + total + " SR</b>. Your order will be ready in " + time + ".</p>" +
			"<p>We will call you on " + phone + " if we need anything.</p>" +
			"</div>";

		alert("Your order is placed. Thank you!");
	}
}



function sendMessage() {
	var name = document.getElementById("contactName").value;
	var email = document.getElementById("email").value;
	var subject = document.getElementById("subject").value;
	var message = document.getElementById("userMessage").value;

	if (name == "") {
		alert("Please write your name.");
	} else if (email == "") {
		alert("Please write your email.");
	} else if (subject == "Choose a subject") {
		alert("Please choose a subject.");
	} else if (message == "") {
		alert("Please write your message.");
	} else {
		document.getElementById("thanks").innerHTML = "<div class='box'>" +
			"<h3>Thank you " + name + "!</h3>" +
			"<p>We got your message about <b>" + subject + "</b>. We will reply to " + email + " soon.</p>" +
			"</div>";

		alert("Your message is sent!");
	}
}
