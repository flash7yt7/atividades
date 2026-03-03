
let peso =Number(prompt("Primeiro, qual é o seu peso atual em kg? (Ex: 70.5)"));
let altura = Number(prompt("E qual é a sua altura em metros? (Ex: 1.75)"));

if ( peso <= 0,  altura <= 0) {
    
    console.log("o numero que você digitou é invalido");

} else {

    let imc = peso / (altura * altura);
    let resultado = imc; 
    let mensagem = "Seu IMC é " + resultado;

    if (imc < 18.5) {
        console.log(mensagem + "Você está na faixa: Abaixo do peso.");
    } 
    else if (imc >= 18.5 && imc <= 24.9) {
        console.log(mensagem + "Parabéns! Você está na faixa: Peso normal.");
    } 
    else if (imc >= 25 && imc <= 29.9) {
        console.log(mensagem + "Você está na faixa: Sobrepeso.");
    } 
    else {
        console.log(mensagem + "Você está na faixa: Obesidade. !");
    }

    console.log("Cálculo realizado com sucesso para o IMC: " + resultado);
}