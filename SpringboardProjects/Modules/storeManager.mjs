import { addItem, removeItem, listItems }  from "./inventory.mjs";

addItem("Sword");
addItem("Shield");
addItem("Helmet");
addItem("Health Potion");

removeItem("Helmet");

listItems();