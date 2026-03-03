
let polegadas = Number(prompt("informe a quantidade de polegadas (em polegadas:)"));
let qualidade = Number(prompt("informe a qualidade da televisão (1 hd ou 2 4k:)"));
let comprimento = 2.54 * polegadas;


if (qualidade == 1){
    let distancia = comprimento * 2.5;
    console.log("A distancia recomendada é:" + distancia)
}
 else if (qualidade == 2){
    let distancia = comprimento * 3.5
    console.log ("a distancia recomendada é:" + distancia)
}
else {
    console.log ("Opção ivalida.")
}

