// Seleciona os elementos importantes
const botoes = document.querySelectorAll(".add-carrinho"); //Pega todos os botões de adicionar ao carrinho
const listaCarrinho = document.getElementById("lista-carrinho"); //
const totalSpan = document.getElementById("total");

let total = 0;

// Para cada botão, adiciona um evento de clique
botoes.forEach(botao  => {
    botao.addEventListener ("click", () => {  //Faz algo acontecer quando o botão é clicado
        const nome = botao.getAttribute("data-nome"); //direto do HTML
        const preco = Number(botao.getAttribute("data-preco")); //direto do HTML

        total += preco;
        totalSpan.textContent = total.toFixed(2)

        //Cria o item no carrinho
        const li = document.createElement("li");

        //Texto do item
        const texto = document.createElement("span");
        texto.textContent = `${nome} - R$ ${preco.toFixed(2)}`;

        //Botão de remover
        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "X";
        botaoRemover.style.background = "red";
        botaoRemover.style.color = "white";
        botaoRemover.style.border = "none";
        botaoRemover.style.padding = "5px 10px";
        botaoRemover.style.borderRadius = "5px";
        botaoRemover.style.cursor = "pointer";

        //Quando clica no X > remove o item
        botaoRemover.addEventListener("click", () => {
            li.remove();              //remove da tela
            total -= preco;           //subtrai do total
            totalSpan.textContent = total.toFixed(2); //atualiza total
        })

        //monta o item
        li.appendChild(texto);
        li.appendChild(botaoRemover)

        //adiciona oa carrinho
        listaCarrinho.appendChild(li);

    });

    const form = document.getElementById("form-pedido");

    form.addEventListener("submit", function(event){
        event.preventDefault(); //impede o envio normal

        const nome = form.nome.value
        const endereco = form.endereco.value
        const bairro = form.bairro.value
        const telefone = form.telefone.value
        const pagamento = form.pagamento.value
        
        //Pega os itens do carrinho
        const itens = document.querySelectorAll("#lista-carrinho li");

        if (itens.length === 0){
            alert("Seu carinho está vazio.");
            return;
        }

        let mensagem = `*PEDIDO DE GÁS*\n\n`;
        mensagem += `*Cliente:* ${nome}\n`;
        mensagem += `*Endereco* ${endereco}\n`;
        mensagem += `*Bairro* ${bairro}\n`;
        mensagem += `*Telefone* ${telefone}\n`;
        mensagem += `*Pagamento* ${pagamento}\n`;
        

        itens.forEach(item => {
            mensagem += `- ${item.innerText.replace("X", "").trim()}\n`;
        });

        mensagem += `\n*Total:* R$ ${total.toFixed(2)}`;

        //Número do whatsapp
        const numero = "5511963029094";

        //Converter mensagem
        const mensagemCodificada = encodeURIComponent(mensagem);

        //Gerar link
        const url = `https://wa.me/${numero}?text=${mensagemCodificada}`;

        //Abrir Whatsapp
        window.open(url, "_blank");

        
    });

    document.getElementById("btnBotijao").addEventListener("click", function() {
        document.getElementById("botijoes").scrollIntoView({
            behavior: "smooth"
        })
    });


});    