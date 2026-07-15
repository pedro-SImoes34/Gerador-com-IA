let enderecoIA = "https://api.groq.com/openai/v1/chat/completions"

async function gerarPagina() {
    let pedUser = document.querySelector('.digit').value
    let resposta = await fetch(enderecoIA, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${config.API_KEY}`
        },

        body: JSON.stringify({
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {
                    "role": "user",
                    "content": pedUser
                },
                {
                    "role": "system",
                    "content": "Você é um programador. Você recebe um tema de negócio e cria uma página com HTML e CSS. Responda apenas com código. A página deve ser em português do Brasil"
                }
            ],
        })
    })
    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
    let codBox = document.querySelector(".bloco-codigo")
    let siteBox = document.querySelector(".bloco-site")
    codBox.textContent = resultado
    siteBox.srcdoc = resultado
}