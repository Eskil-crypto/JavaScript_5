 // JavaSCript Oppgaver 
console.log("Oppgave 1");

function summerTreTall() {
   let tall1 = prompt("Skriv in det første tallet");
    let tall2 = prompt("Skriv in det andre tallet");
    let tall3 = prompt("Skriv in det tredje tallet");

tall1 = Number(tall1);
tall2 = Number(tall2);
tall3= Number(tall3)

let sum = tall1 + tall2 + tall3;

alert("Summen av de tre tallene er: " + sum)

}   

summerTreTall();

//Oppgave 2
console.log("Oppgave 2");

function sammenlignTall() {
    let tall1 = Math.round(Math.random()*10) 
    let tall2 = Math.round(Math.random()*10) 

    if (tall1 > tall2) {
        alert(tall1 + "er større en" + tall2);
    }
    else if ( tall1 < tall2) {
        alert(tall1 + "er mindre enn" + tall2);
    }
    else {
        alert(tall1 + "er lik" + tall2);
    }

}
sammenlignTall();


//Oppgave 3
console.log("Oppgave 3");

function Kalkulator() {
    let tall1 = Number(prompt("Skriv inn det første tallet:"))
    let tall2 = Number(prompt("Skriv inn det andre tallet"))
    let operasjon = prompt("Skriv inn operasjonen (+, -, * eller /):");

    if (operasjon === "+") {
        alert(tall1 + tall2);
    } else if (operasjon === "-") {
        alert(tall1 - tall2);
    } else if (operasjon === "*") {
        alert(tall1 * tall2);
    } else if (operasjon === "/"){
        alert(tall1 / tall2)
    } else {
        alert("Ugyldig operasjon")
    }
}

Kalkulator();

//Oppgave 4
console.log("Oppgave 4");

function tilfeldigeTal() {
    let min = Number(prompt("Skriv inn minste tall"))
    let max = Number(prompt("Skriv inn største tall"))

    let tall = 0;

    while (tall < min || tall > max) {
        tall = Math.round(Math.round()*max)
    }
    alert("Tilfeldig tall mellom" + min + "og" + max + ": " + tall);
    }
tilfeldigeTal();


//SPørsmål 5

console.log("Spørsmål 5");

function sumTilfeldigeTall() {
    let sum = 0 ;

    for ( let i = 0; i < 10; i++){
        let tall = Math.round(Math.round() *20 + 1);
        sum = sum + tall; 
    }


    alert("Summen av de 10 tilfeldige tallene er:" + sum);

}

sumTilfeldigeTall();