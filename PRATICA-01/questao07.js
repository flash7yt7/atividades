let numeros = [2, 7, 10, 13, 15, 20, 23];
let somaPrimos = 0;
let listaPrimosEncontrados = [];

cosole.log("Vamos analisar os números: " + numeros);

for (let i = 0; i < numeros; i++) {
    let numeroAtual = numeros;
    let ePrimo = true;

    if (numeroAtual <= 1) {
        ePrimo = false;
    } else {

        for (let divisor = 2; divisor <= numeroAtual / 2; divisor++) {
            if (numeroAtual % divisor === 0) {
                ePrimo = false; 
                
            }
        }
    }

    if (ePrimo) {
        somaPrimos = somaPrimos + numeroAtual;
        
    }
}


if (listaPrimosEncontrados.length > 0) {
    console.log("Primos encontrados: " + listaPrimosEncontrados, "A soma total desses números é" + somaPrimos);
} 
else {
    comsole.log("Não encontramos nenhum número primo na sua lista.");
}