
let circulo = number(prompt("digite o valor do raio do círculo:"));
let raio = circulo;

if ( raio <= 0) {
console.log("você não digitou um número válido para o raio.");
}
 else {
    let perimetro = 2 * Math.PI * raio;
    let area = Math.PI * (raio ** 2);
console.log("Cálculo concluído! Confira os resultados no console do navegador." + perimetro + area);
}