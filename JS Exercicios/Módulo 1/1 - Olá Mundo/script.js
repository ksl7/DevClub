console.log('olá mundo')
// // Projetinho OLÁ MUNDO
// // Simbora!  
// Escreva um programa que exiba "Olá, mundo!" no console.

// Coletar essa DIV é importante para que eu possa estilizar.
let son = document.querySelector('div.son')

// Coletando este H1 para que eu possa estilizar.
let helloWorld = document.querySelector('h1.helloWorld')
// Coletando a tag P para estilizar e exibir TEXTO.
let description = document.querySelector('p.description')
// Coletando este BUTTON para dar início a mecânica do projeto.
let callToAction = document.querySelector('button.callToAction')

// Nesta FUNCTION é onde tudo começa.
function action() {

    // O BUTTON desaparece.
    callToAction.style.display = 'none'
    // Estilizando a borda da DIV.son.
    son.style.border = '1px solid gold'
    // Editando texto do H1.helloworld.
    helloWorld.innerHTML = 'Olá, mundo!'
    // Estilizando o texto do P.description.
    description.innerHTML = 'Olá aqui estou eu com este projetinho bem simples que decidi fazer pois senti que não seria o suficiente apenas  escrever OLÁ, MUNDO no meu console mas mesmo assim acabei fazendo então caso queria pode conferir seu console.'
    // Aumentando a fonte.
    description.style.fontWeight = 700

    // Chamando a FUNCTION RESET() resonsável por uma nova configuração.
    reset()

}

// A FUNCTION RESET desaparece com as configurações anteriores após 13 segundos.
function reset() {

    setTimeout(() => {
        // Desaparece com a borda da DIV.
        son.style.border = ''
        // Desaparece com o H1.helloworld.
        helloWorld.innerHTML = ''
        // Reescreve o texto do P.description.
        description.innerHTML = 'BOA SORTE!'
        // Aumenta a fonte.
        description.style.fontWeight = 700
        // Desaparece com o BUTTON.callToAction.
        callToAction.style.display = 'none'
    }, 13000);

}