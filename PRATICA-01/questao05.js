
let nota1 = Number(prompt("Digite sua nota da N1 (Peso 2):"));
let nota2 = Number(prompt("Digite sua nota da N2 (Peso 3):"));

if (nota1, nota2, nota1 < 0 , nota2 > 10) {
    
    console.log("Parece que as notas digitadas não são válidas. Tente novamente com valores de 0 a 10.");

} else {
 
    let peso1 = 2;
    let peso2 = 3;
    let mediaFinal = ((nota1 * peso1) + (nota2 * peso2)) / (peso1 + peso2);

    console.log("Nota N1: " + nota1);
    console.log("Nota N2: " + nota2);
    console.log("Média Final: " + mediaFinal);

    if (mediaFinal >= 6.0) {
        console.log("Parabéns! Sua nota final foi " + mediaFinal  + ". Você está APROVADO(A)!");
    } else {
        console.log("sua nota final foi " + mediaFinal  + ". Você ficou REPROVADO(A). Não desista, foque na recuperação!");
    }
}