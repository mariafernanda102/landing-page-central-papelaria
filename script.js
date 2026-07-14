const formulario = document.getElementById('form-contato');

formulario.addEventListener('submit', function (evento) {
  
    evento.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const cep = document.getElementById('cep').value;

    
    if (nome && email && cep) {
        alert(`Obrigado(a) pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset(); 
    }
});



const campoCep = document.getElementById('cep');
const campoEndereco = document.getElementById('endereco');


campoCep.addEventListener('blur', function() {
    
   
    let cep = campoCep.value.replace(/\D/g, '');

   
    if (cep.length === 8) {
        
        campoEndereco.value = "Carregando endereço...";

        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(resposta => resposta.json()) 
            .then(dados => {
                
               
                if (dados.erro) {
                    campoEndereco.value = "";
                    alert("CEP não encontrado! Verifique os números.");
                } else {
                 
                    let enderecoCompleto = `${dados.logradouro}, ${dados.bairro} - ${dados.localidade}/${dados.uf}`;
                    
                    
                    campoEndereco.value = enderecoCompleto;
                }
            })
            .catch(erro => {
                campoEndereco.value = "";
                alert("Erro ao buscar o CEP. Tente novamente mais tarde.");
            });

    } else {
        alert("Formato de CEP inválido. Digite 8 números.");
    }
});