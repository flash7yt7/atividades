
let valorA = Number(prompt("Digite o primeiro número (início):"));
let valorB = Number(prompt("Digite o segundo número (fim):"));

if (valorA, valorB) {
    console.log("Você precisa digitar números inteiros válidos.");
}
 else {
    let inicio = Math.max (valorA, valorB);
    let fim =  Math.max(valorA, valorB);
    
    let impares = [];

    console.log("Procurando ímpares entre " + inicio + " e " + fim);

    for (let i = inicio; i <= fim; i++) {
   
        if (i % 2 !== 0) {
            impares;
        }
    }

   
    if (impares > 0) {
        console.log("Encontrei estes números ímpares:\n" + impares);
    } else {
        console.log("Não existem números ímpares nesse intervalo.");
    }
}