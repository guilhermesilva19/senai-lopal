let valor = Number(prompt("Digite o valor: "))

if (valor <= 100) {
    // bloco de código -> true
    alert("Sem desconto!")
}

else if (valor <= 299.99) {
    let desconto = valor * 0.1
    let valor_total = valor - desconto
    alert(`10% de desconto: ${valor_total}`)
}

else if (valor <= 499.99) {
    let valor_total = valor * 0.8
    alert(`20% de desconto ${valor_total}`)
}

else {
    let valor_total = valor * 0.7
    alert(`30% de desconto ${valor_total}`)
}


let valor_produto = Number(prompt("Digite o Valor"))
let desconto = Number(prompt("Digite o Desconto"))

let desconto_convertido = desconto / 100
let desconto_produto = desconto_convertido + valor_produto
let valor_final = valor_produto - desconto_produto

alert(`o desconto vai ser ${desconto_produto}`)
alert(`o preço do produto vai ser ${valor_final}`)