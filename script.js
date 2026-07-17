const botao = document.getElementById("btnSaibaMais");

botao.addEventListener("click", function(){

    alert("Obrigado pelo interesse! Venha conhecer a Loucos por Café ☕");

});

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

    formulario.reset();

});

function buscarCEP(){

    const cep = document.getElementById("cep").value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)

    .then(resposta => resposta.json())

    .then(dados =>{

        document.getElementById("rua").innerHTML = dados.logradouro;

        document.getElementById("bairro").innerHTML = dados.bairro;

        document.getElementById("cidade").innerHTML =
            dados.localidade + " - " + dados.uf;

    })

    .catch(() =>{

        alert("CEP não encontrado.");

    });

}