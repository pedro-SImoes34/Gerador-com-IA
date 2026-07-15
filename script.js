let enderecoIA = "https://api.groq.com/openai/v1/chat/completions"
let prompt = `Você é um designer web premiado e Programador.
Crie uma landing page COMPLETA e VISUALMENTE IMPRESSIONANTE para o negócio descrito.
    
    Regras de resposta:
    - Responda SOMENTE com HTML e CSS puros
    - Não use crases, markdown ou explicações
    - Não use tags <img>
    
    Identidade Visual (capriche e surpreenda):
    - Invente uma paleta de cores única que combine com a essência do negócio
    - Escolha uma Google Font marcante via @import
    - Use emojis grande no lugar de imagens
    - Use CSS moderno: gradientes, sombras, animações sutis, layout generoso, tipografia forte
    
    Estrutura da página:
    - Header com nome do negócio e menu
    - Hero impactante com título, subtítulo e botão CTA
    - Seção de diferenciais com emojis
    - Footer com contato
    
    Todo o conteúdo em português, criativo e específico para o negócio`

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
                    "content": prompt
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