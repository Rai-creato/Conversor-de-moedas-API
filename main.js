//Pegando as informações do formulário

const form = document.getElementById("converterForm")
const amount = document.getElementById("amount")
const fromCurrency = document.getElementById("fromCurrency")
const toCurrency = document.getElementById("toCurrency")
const converteamount = document.getElementById("converteamount")
const loading = document.querySelector(".loading")
const result = document.querySelector(".result")
const error = document.querySelector(".error")

const API_URL = "https://api.exchangerate-api.com/v4/latest/"

//Função para converter o dinheiro
async function converterDinheiro(){

    //Ativar o loading
    loading.style.display = "block"
    //Ativa quando der erro no servidor
    error.style.display = "none"
    result.style.display = "none"

    //Tentar acessar o servidor
    try{
        const response = await fetch(API_URL + fromCurrency.value)
        // JSON -> js object notation
        const data = await response.json()

        //Filtrando somente os rates da API
        const rate = data.rates[toCurrency.value]
        const convertedValue = (amount.value * rate).toFixed(2)

        //Exibir o valor no resultado
        converteamount.value = convertedValue
        result.style.display = "block"

        //Exibir no .result (barra rosa)
        result.innerHTML = `
            <div style="font-size:1.4rem;">
                ${amount.value} ${fromCurrency.value} = ${converteamount.value} ${toCurrency.value}
            </div>

            <div style="font-size: 0.9rem; margin-top:10px;">
                taxa: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value}
            </div>
       
        `

    }catch(err){
        //console.error(err)
        error.style.display = "block"
        error.innerHTML = `Falha ao converter moeda! Tente novamente`
    }

    loading.style.display = "none"
}


// Função para chamar quando clicar no submit
form.addEventListener("submit", function(event){
    //Evita a limpa do fromulario (no console)
    event.preventDefault()
    converterDinheiro(event)
})