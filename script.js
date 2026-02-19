const form = document.getElementById("formCadastro");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const ingresso = document.querySelector('input[name="ingresso"]:checked');
    const newsletter = document.querySelector('input[name="newsletter"]:checked');

    if (!ingresso) {
        alert("Escolha um tipo de ingresso!");
        return;
    }

    let tipoIngresso = ingresso.value;
    let receberEmail = newsletter ? "Sim" : "Não";

    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Telefone:", telefone);
    console.log("Ingresso:", tipoIngresso);
    console.log("Receber novidades:", receberEmail);

    alert("Inscrição feita com sucesso, " + nome + "!");

    form.reset();
});
