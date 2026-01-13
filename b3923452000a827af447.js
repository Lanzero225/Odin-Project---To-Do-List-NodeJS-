import "./styles.css";
import { menu, buildMenu } from "./menu.js";
import {buildHome} from "./home.js";
import {buildContact} from "./contact.js";
import odinImage from "./odin.png";

   

document.addEventListener('DOMContentLoaded', () => {
    loadHome();
});

document.getElementById("home-button").onclick = loadHome;
document.getElementById("menu-button").onclick = loadMenu;
document.getElementById("contact-button").onclick = loadContact;

function clearContent(){
    const mainDiv = document.getElementById("content");
    mainDiv.innerHTML="";
}

function loadHome(){
    clearContent();
    const mainDiv = document.getElementById("content");
    console.log("EEE");
    buildHome(mainDiv);
}


function loadMenu(){
    clearContent();
    const mainDiv = document.getElementById("content");
    buildMenu(mainDiv);
}



function loadContact(){
    clearContent();
    const mainDiv = document.getElementById("content");
    buildContact(mainDiv);
}