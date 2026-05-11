
let chave = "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"
let edereco = "https://api.groq.com/openai/v1/chat/completions"
let prompt = `você é um designer web premiado e programador.
crie uma landing page completa e visualmente impressionante para o negócio descrito.
                     regras de resposta:
                     - responda somente com HTML e CSS puro 
                     - não use crases,markdown ou explicações
                     - não use tag <img>
                     
                     identidade visual(capriche e surpreenda):
                     - ivente umvocêa paletas de cores únicas que combinem com a essência do negócio
                     - esolha uma google font marcante via @import
                     - use emojis grande no lugar de imagem
                     - use CSS moderno: gradientes, sombras, animações sutis, layout generoso, tipografia Forte
                      
                     estrutura da página:
                     - header com o nome do negócio e menu 
                     - hero impactante com título, subtítulo e botão CTA 
                     - seção de diferenciais com emojis 
                     - depoimento de cliente 
                     - footer com contato
                      todo conteúdo em português, criativo e específico para o negócio.`


     async function gerarcodigo() {

    let textarea = document.querySelector(".texto-pagina").value

    console.log(textarea)

    let resposta = await fetch(edereco, {
        method: "post",
        headers: {
            "content-type": "application/json",
            "Authorization": "Bearer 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"

        },
        body: JSON.stringify({
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {
                    "role": "user",
                    "content": textarea
                },
                {
                     "role": "system",
                    "content":prompt
                }
            ],

        })
    })

  let dados = await resposta.json()
  let resultado = dados.choices[0].message.content
  let espacocodigo = document.querySelector(".bloco-codigo")
  let espacosite = document.querySelector(".bloco-site")

  espacocodigo.textContent = resultado
  espacosite.srcdoc = resultado

  console.log(resultado)


}
