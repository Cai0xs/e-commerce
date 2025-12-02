const vendas = [150, 0, null, 300, 50, 10, 1200, "CANCELADA", 55];
const TAXA_DESCONTO = 0.9;

function calcularImperativo(listaDeVendas) {
    let totalFaturamento = 0;

    for (const venda of listaDeVendas) {

        if (typeof venda === 'number' && venda > 0) {
            totalFaturamento += venda * TAXA_DESCONTO;
        }
    }

    return totalFaturamento;
}

const isValid = (venda) => typeof venda === 'number' && venda > 0;
const applyDiscount = (valor) => valor * TAXA_DESCONTO;
const sumTotals = (total, valorAtual) => total + valorAtual;

function calcularFuncional(listaDeVendas) {

    return listaDeVendas
        .filter(isValid)
        .map(applyDiscount)
        .reduce(sumTotals, 0);
}

document.addEventListener('DOMContentLoaded', () => {
    const resultadoA = calcularImperativo(vendas);
    const resultadoB = calcularFuncional(vendas);

    const formatarMoeda = (valor) => `R$ ${valor.toFixed(2)}`;

    document.getElementById('resultado-imperativo').textContent = formatarMoeda(resultadoA);
    document.getElementById('resultado-funcional').textContent = formatarMoeda(resultadoB);
});

console.log(`Resultado Imperativo: ${calcularImperativo(vendas).toFixed(2)}`);
console.log(`Resultado Funcional: ${calcularFuncional(vendas).toFixed(2)}`);
