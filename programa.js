const cadastra = document.getElementById("cadastro");
const tabela = document.getElementById('tabela2');


// Função para avaliar a pressão
function avaliarPressao(pressao) {
    const partes = pressao.split("/"); // ex: "12/80"
    if (partes.length !== 2) return "Formato inválido";

    const sistolica = parseInt(partes[0]);
    const diastolica = parseInt(partes[1]);

    if (isNaN(sistolica) || isNaN(diastolica)) return "Valor inválido";

    switch (true) {
        case (sistolica < 130 && diastolica < 85):
            return "Pressão arterial dentro do nível normal ✅";
        case (sistolica === 130 || diastolica === 85):
            return "Pressão arterial levemente elevada ⚠️";
        case (sistolica === 140 || diastolica === 90):
            return "Hipertensão leve.  acompanhamento médico 🔴";
        case (sistolica >= 150 || diastolica >= 100):
            return "Hipertensão alta. acompanhamento médico imediato 🚨" ;
        default:
            return "Verificar valores ⚠️";
    }
}

// cadastra os dados da tabela 
cadastra.addEventListener('click', ()=>{

    const nome = document.getElementById("Nome").value.trim();
    const precao = document.getElementById("pre").value.trim();

    if(!nome || !precao){
        alert("Digite o nome do Paciente ou Usuario!");
        return;
    }

    const agora = new Date();
    const data = agora.toDateString();
    const hora = agora.toLocaleTimeString();

    const avaliacao = avaliarPressao(precao); // Avaliação imediata

    const dados = JSON.parse(localStorage.getItem("cadastro")) || [];
    dados.push({nome, precao, data, hora, avaliacao});
    localStorage.setItem('cadastro', JSON.stringify(dados));

    atualizar(); // Atualiza a tabela na hora

    // Limpa os campos
    document.getElementById("Nome").value = "";
    document.getElementById("pre").value = "";
});

// função para atualizar a tabela
function atualizar(){
   
    const linhas = tabela.getElementsByTagName("tr");
    while(linhas.length > 1){
        tabela.deleteRow(1);
    }

    const dados = JSON.parse(localStorage.getItem("cadastro")) || [];

     dados.forEach((item,index) => {
        const tr = document.createElement('tr');

        tr.innerHTML = `

        
            <td>${item.nome}</td>
            <td>${item.precao}</td>
            <td>${item.data}</td>
            <td>${item.hora}</td>
            <td>${item.avaliacao}</td>

             <td>

             <div id="ce">
            <button class="btn-excluir"><img src="imagens/licheira2.svg" alt=""></button>
           
           

           


            <button class="btn-atualizar"> <a href="dashboard.html" target="_blank" rel="noopener noreferrer">
       <img src="imagens/dash.svg" alt=""></a></button> 
            <button  class="btn-imprimir" onclick="gerarPDF()"><img src="imagens/imprimir.svg" alt="" ></button>
            </div>
             </td> 
            
        `;

         
         tabela.appendChild(tr);

    // BOTÃO EXCLUIR
       const botaoExcluir = tr.querySelector(".btn-excluir");

       botaoExcluir.addEventListener("click", () => {

        const dados = JSON.parse(localStorage.getItem("cadastro")) || [];

        dados.splice(index, 1); // remove pelo índice

        localStorage.setItem("cadastro", JSON.stringify(dados));

        atualizar(); // redesenha tabela
    });



        tabela.appendChild(tr);
    });
}


function gerarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const dados = JSON.parse(localStorage.getItem("cadastro")) || [];

  // Título
  doc.setFontSize(16);
  doc.text("Relatório de Pressão Arterial", 14, 20);

  // Data
  doc.setFontSize(10);
  doc.text("Gerado em: " + new Date().toLocaleString(), 14, 28);

  // Montar dados da tabela
  const tabela = dados.map(item => [
    item.nome,
    item.precao,
    item.data,
    item.hora
  ]);

  doc.autoTable({
    head: [["Nome", "Pressão", "Data", "Hora"]],
    body: tabela,
    startY: 35
  });

  doc.save("relatorio_pressao.pdf");
}




// atualiza a tabela quando a página carrega
atualizar();
