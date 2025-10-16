const form = document.getElementById('note-form');
const splitSum = document.getElementById('split-sum');
const charitySum = document.getElementById('charity-sum');

function calcSplit(event){
    event.preventDefault();
    let total = parseInt(form["friends-sum"].value);
    let sum = parseInt(form["total-sum"].value);
    let tips = parseInt(form["tips"].value) || 0;

    let splittedAmount = (sum + (sum * (tips / 100))) / total;
    totAmount = Math.ceil(splittedAmount);
    let charityAmount =totAmount-splittedAmount;

    form.style.display = "none";

    splitSum.textContent = `Each person should pay: $${totAmount.toFixed(2)}`;
    charitySum.textContent = `Charity amount per person: $${charityAmount.toFixed(2)}`;
    
} 
form.addEventListener('submit', calcSplit); 