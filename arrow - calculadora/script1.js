const quadrado = (n) => n ** 2
const cubo = (n) => n ** 3
const raizQuadrada = (n) => Math.sqrt(n)

let historico = []

const atualizarHistorico = () => {
    const lista = document.getElementById('listaHistorico')
    if (lista) {
        if (historico.length === 0) {
            lista.innerHTML = '<li class="list-group-item">Nenhuma operação realizada</li>'
        } else {
            lista.innerHTML = historico.map(item => 
                `<li class="list-group-item">${item.numero} → ${item.resultado} (${item.operacao})</li>`
            ).join('')
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('numeroForm')
    const resultado = document.getElementById('resultado')
    const numeroInput = document.getElementById('numero')
    const operacaoSelect = document.getElementById('operacao')
    
    form.addEventListener('submit', (e) => {
        e.preventDefault()
        
        const numero = parseFloat(numeroInput.value)
        const operacao = operacaoSelect.value
        
        let res
        let nomeOp
        
        if (operacao === 'quadrado') {
            res = quadrado(numero)
            nomeOp = 'Quadrado'
        } else if (operacao === 'cubo') {
            res = cubo(numero)
            nomeOp = 'Cubo'
        } else if (operacao === 'raiz') {
            if (numero < 0) {
                resultado.innerHTML = 'Erro: não existe raiz quadrada de número negativo'
                return
            }
            res = raizQuadrada(numero)
            nomeOp = 'Raiz Quadrada'
        }
        
        resultado.innerHTML = `${nomeOp}: ${numero} → ${res}`
        
        historico.unshift({ numero: numero, resultado: res, operacao: nomeOp })
        if (historico.length > 10) historico.pop()
        
        atualizarHistorico()
        numeroInput.value = ''
        numeroInput.focus()
    })
})