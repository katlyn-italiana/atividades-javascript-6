
 {
    let lista = [];
    for (let i = 1; i <= 5; i++) {
        let item = prompt("Ex 71 - Lista de Compras\nDigite o item " + i + " de 5:");
        if (item) lista.push(item);
    }
    alert("Ex 71 - Itens Adicionados: " + lista.length + "\nLista: " + lista.join(", "));
    
    let remover = prompt("Digite um item para remover:");
    let index = lista.indexOf(remover);
    if (index !== -1) {
        lista.splice(index, 1);
        alert("Ex 71 - Item removido!\nNova lista: " + lista.join(", "));
    } else {
        alert("Ex 71 - Item não encontrado.");
    }
}


 {
    let contato = {
        nome: prompt("Nome:"),
        telefone: prompt("Telefone:"),
        email: prompt("Email:")
    };
    alert("Ex 72 - Dados:\nNome: " + contato.nome + "\nTel: " + contato.telefone + "\nEmail: " + contato.email);
    
    let atualizar = prompt("Atualizar 'telefone', 'email' ou 'limpar'?");
    if (atualizar === "telefone") contato.telefone = prompt("Novo telefone:");
    if (atualizar === "email") contato.email = prompt("Novo email:");
    if (atualizar === "limpar") {
        if(confirm("Limpar tudo?")) { contato.nome = ""; contato.telefone = ""; contato.email = ""; }
    }
    alert("Ex 72 - Objeto Atualizado:\n" + JSON.stringify(contato, null, 2));
}


 {
    let idades = [];
    for (let i = 1; i <= 5; i++) {
        idades.push(Number(prompt("Digite a idade " + i + ":")));
    }
    let maiores = idades.filter(idade => idade >= 18);
    alert("Ex 73 - Idades: " + idades.join(", ") + 
          "\nMaiores de 18: " + maiores.join(", ") +
          "\nTotais: " + maiores.length + " maiores, " + (idades.length - maiores.length) + " menores.");
}


 {
    let precos = [];
    let soma = 0;
    for (let i = 1; i <= 4; i++) {
        let p = Number(prompt("Preço " + i + ":"));
        precos.push(p);
        soma += p;
    }
    let media = soma / precos.length;
    let maior = Math.max(...precos);

    let novosPrecos = precos.filter(p => p !== maior);
    let novaSoma = novosPrecos.reduce((a, b) => a + b, 0);
    let novaMedia = novaSoma / novosPrecos.length;

    alert("Ex 74 - Resultado\nSoma Total: R$ " + soma.toFixed(2) + 
          "\nMédia Original: R$ " + media.toFixed(2) +
          "\n\nApós remover o maior (R$ " + maior + "):" +
          "\nNova Média: R$ " + novaMedia.toFixed(2));
}


 {
    let produto = { nome: prompt("Produto:"), quantidade: Number(prompt("Qtd:")) };
    alert("Ex 75 - " + (produto.quantidade > 0 ? "Em estoque" : "Fora de estoque"));
    
    let acao = prompt("Deseja 'repor' ou 'retirar'?");
    let valor = Number(prompt("Quantidade:"));
    if (acao === "repor") produto.quantidade += valor;
    if (acao === "retirar") produto.quantidade -= valor;
    alert("Ex 75 - Novo estado: " + produto.quantidade + " unidades.");
}


{
    let usuarios = [
        {nome: "Ana", email: "ana@email.com"},
        {nome: "Beto", email: "beto@email.com"},
        {nome: "Cuca", email: "cuca@email.com"}
    ];
    let busca = prompt("E-mail para buscar:");
    let index = usuarios.findIndex(u => u.email === busca);
    
    if (index !== -1) {
        if (confirm("Encontrado: " + usuarios[index].nome + ". Remover?")) {
            usuarios.splice(index, 1);
            alert(" Ex 76 - Removido! Restaram: " + usuarios.length);
        }
    } else {
        alert("Não encontrado.");
    }
}


 {
    let tarefas = [];
    for(let i=1; i<=3; i++) tarefas.push({texto: prompt("Tarefa "+i), feita: false});
    
    let idx = Number(prompt("Índice (0-2) para marcar como feita:"));
    if(tarefas[idx]) tarefas[idx].feita = true;
    
    let concluidas = tarefas.filter(t => t.feita).length;
    alert("Ex 77 - Tarefas Concluídas: " + concluidas);
}

{
    let itens = [];
    for(let i=1; i<=6; i++) {
        itens.push({nome: prompt("Item "+i), cat: prompt("Categoria (comida/limpeza):")});
    }
    let contagem = {};
    itens.forEach(item => contagem[item.cat] = (contagem[item.cat] || 0) + 1);
    alert("Ex 78 - Categorias:\n" + JSON.stringify(contagem));
}


{
    let jogadores = [];
    for(let i=1; i<=4; i++) jogadores.push({nome: prompt("Nome "+i), pontos: Number(prompt("Pontos:"))});
    
    let melhor = jogadores.reduce((p, c) => p.pontos > c.pontos ? p : c);
    alert("Ex 79 - Maior Pontuador: " + melhor.nome + " (" + melhor.pontos + ")");
}


 {
    let carrinho = [];
    let total = 0;
    for(let i=1; i<=5; i++) {
        let nome = prompt("Produto "+i+" (vazio para parar):");
        if(!nome) break;
        let preco = Number(prompt("Preço:"));
        carrinho.push({nome, preco});
        total += preco;
    }
    let frete = total > 100 ? 0 : 10;
    alert("Ex 82 - Total: R$ " + total + "\nFrete: R$ " + frete);
}