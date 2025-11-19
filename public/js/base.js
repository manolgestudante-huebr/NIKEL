const nome = "Luiz Gustavo"
let nome2 = "";
let pessoaDefault =  {
    nome:"Luiz Gustavo",
    idade : "19",
    trabalho: "Programador",

}
let nomes = ["Luiz Gustavo" , "Geovanna Rodrigues" , "Pedro Silva"]
let pessoas = [
    {
        nome:"Luiz Gustavo",
        idade : "19",
        trabalho: "Programador",
    },
    {
        nome:"Geovanna",
        idade : "19",
        trabalho: "UX/UI Designer",
    }
];

let pessoasListaVazia =[];


function alterarNome() {
    nome2 ="Geovanna"
    console.log("Valor Alterado:");
    console.log (nome2);

}

function recebeEalteraNome(novoNome) {
    nome2=novoNome;
    console.log("Valor Alterado recebendo um nome:")
    console.log(nome2);
}

function imprimirPessoa (pessoa) {
    console.log("Nome:");
    console.log(pessoa.nome);

    console.log("Idade:");
    console.log(pessoa.idade);

    console.log("Trabalho:");
    console.log(pessoa.trabalho);
}

function adicionarPessoa(pessoa){
    pessoas.push(pessoa);
}

function imprimirPessoa(){
    console.log("-------IMPRIMIR PESSOAS--------")
    pessoas.forEach((item) => {
        //console.log("Nome:")
        //console.log(item.nome);

        //console.log("Idade:");
        //console.log(item.idade);

        //console.log("Trabalho:");
        //console.log(item.trabalho);

        console.log(item);
    })
}

adicionarPessoa(
    {
        nome:'Pedro Silva',
        idade:'28',
        Trabalho: "porteiro",
    }
)

console.log(pessoas);

imprimirPessoa();
//console.log(nomes[2]);

//imprimirPessoa(pessoaDefault);

//imprimirPessoa({
 //   nome:"Geovanna",
   // idade : "18",
    //t//rabalho: "UX/UI Designer",

//});


//recebeEalteraNome("João Miguel dos Santos");
//recebeEalteraNome("Maria Silva");

//alterarNome();
