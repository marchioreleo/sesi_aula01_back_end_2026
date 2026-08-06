//variaveis brutas
x = 10
y = 25
//processamento
soma = x + y
sub = x - y
mult = x * y
div = x / y
resto = x % y
raiz = Math.sqrt(y)
potencia = Math.pow(x, 2)
//saidas concatenadas
console.log("A soma de " + x + " + " + y + " = " + soma)
console.log("A subtração de " + x + " - " + y + " = " + sub)
console.log("A multiplicação de " + x + " * " + y + " = " + mult)
console.log("A divisão de " + x + " / " + y + " = " + div)
console.log("O resto da divisão de " + x + " % " + y + " = " + resto.toFixed(2))
console.log(`A raiz quadrada de ${y} = ${raiz.toFixed(2)}`)
console.log(`A potência de ${x}² = ${potencia}`)
console.log(soma)
