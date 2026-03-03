
let valorHora = Number(prompt("Qual o valor da sua hora de aula? (Ex: 45.50)"));
let horasTrabalhadas = Number(prompt(" quantas horas você trabalhou este mês?"));

if (valorHora <= 0){
    
    console.log("Parece que você digitou um valor inválido.use apenas números positivos.");

} 
else {
    
    let salarioBruto = valorHora * horasTrabalhadas;
    console.log("Cálculo concluído!\nCom " + horasTrabalhadas + " horas trabalhadas, seu salário será de: R$ " + salarioBruto.toFixed(2));
    console.log("finalizado com sucesso.");
}