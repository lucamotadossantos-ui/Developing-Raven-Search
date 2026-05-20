
//Função que armazena o valor do input do modelo do veículo, exibe o valor no console e adiciona o valor a uma lista de veículos exibida na página. Após adicionar o veículo à lista, o campo de input é limpo para permitir a entrada de um novo veículo.
function vehicledata() {
let Inputveiculo = document.getElementById("Inputmodelo");
let veiculo = Inputveiculo.value
document.getElementById("Inputmodelo").textContent= veiculo;
console.log(veiculo)


let Inputmotorizacao = document.getElementById("Inputmotorizacao");
let motorizacao = Inputmotorizacao.value;
document.getElementById("Inputmotorizacao").textContent = motorizacao;
console.log(motorizacao);

//limpa o input do usuário para permitir a entrada de um novo veículo
Inputveiculo.value = "";
Inputmotorizacao.value = "";

//Gol 1.0 12V
if(veiculo === "Gol" || motorizacao === "EA211 1.0 12V"){
    alert("A ferramenta de sincronismo para o modelo Gol 1.0 12V é a ferramenta 111501.");
}

//Gol EA111 1.0 16V
else if(veiculo === "Gol" || motorizacao === "EA111 1.0 16V"){
    alert("A ferramenta de sincronismo para o modelo Gol 1.0 16V é a ferramenta 111500.");
}

//Gol G2 1.0 16V
else if(veiculo === "Gol" || motorizacao === "EA111 1.0 16V"){
    alert("A ferramenta de sincronismo para o modelo Gol G2 1.0 16V é a ferramenta 111500.");
}

// Modelo Up EA211 1.0 12V TSI(turbo) ou MPI de 2014 a 2021
else if (veiculo === "Up" || motorizacao === "EA211 1.0 12V TSI" || motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Up EA211 1.0 12V(TSI/MPI) é o 111501! \n");
}

// Modelo Up EA211 1.0 12V TSI(turbo) ou MPI de 2014 a 2021
else if (veiculo === "Fox" || motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Fox EA211 1.0 12V MPI é o 111501! \n");
}


// Modelo Fox Bluemotion de 13-16 EA211 1.0 12V MPI
else if (veiculo === "Fox" && motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Fox Bluemotion 1.0 12V MPI é o 111501! \n");
}

//Modelo Fox (15-18) EA211 1.0 12V 3cils.
else if (veiculo === "Fox" && motorizacao === "EA211 1.0 12V 3cils.")
{
   alert("O código do Kit de Sincronismo do Fox 1.0 12V 3cils. é o 111501! \n");
}

// Modelo VW Gol G6 1.0 EA211 MPI 3cils.
else if (veiculo === "Gol" && motorizacao === "EA211 1.0 EA211 MPI 3cils.")
{
   alert("O código do Kit de Sincronismo do VW Gol G6 1.0 EA211 MPI 3cils. é o 111501! \n");
}

//Modelo Polo G6 EA211 (2017>) MPI EA211
else if (veiculo === "Polo" && motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Polo G6 1.0 12V MPI é o 111501! \n");
}

// Modelo Polo Track EA211 1.0 12V MPI 2023>
else if (veiculo === "Polo" && motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Polo Track 1.0 12V MPI é o 111501! \n");
}

//Modelo Tera 1.0 TSi Turbo 2025>
else if (veiculo === "Tera" && motorizacao === "1.0 TSi Turbo 2025>")
{
   alert("O código do Kit de Sincronismo do Tera 1.0 TSi Turbo 2025> é o 111501! \n");
}

//Modelo Voayge G6(16-22) EA211 MPi
else if (veiculo === "Voyage" && motorizacao === "EA211 1.0 12V MPI")
{
   alert("O código do Kit de Sincronismo do Voyage G6(16-22) EA211 MPi é o 111501! \n");
}

//Modelo Golf MK7 (16-17) TSI EA211 1.0 12V turbo
else if (veiculo === "Golf" && motorizacao === "EA211 1.0 12V TSI")
{
   alert("O código do Kit de Sincronismo do Golf MK7 (16-17) TSI EA211 1.0 12V turbo é o 111501! \n");
}

// Modelo Fusca EA888 1ª e 2ª geração 2.0 16V (12-13)
 if (veiculo === "Fusca" && motorizacao === "EA888  2.0 16V")
{
   alert("O código do Kit de Sincronismo do Fusca EA888 1ª e 2ª geração 2.0 16V (12-13) é o 111502! \n");
}

//Modelo T-Cross EA211 1.0 12V 3cils.
else if (veiculo === "T-Cross" && motorizacao === "EA211 1.0 12V 3cils.")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Nivus 2020> 1.0 turbo TSI 12V 3cil
else if (veiculo === "Nivus" && motorizacao === "1.0 turbo TSI 12V 3cil")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Gol G2 1.0 16V AT Aspirado EA111
else if (veiculo === "Gol" && motorizacao === "EA111 1.0 16V AT Aspirado")
{
   alert("O código do Kit de Sincronismo doGol G2 1.0 16V AT Aspirado EA111 é o 111500! \n");
}

//Modelo Parati G2 1.0 16V AT Aspirado
else if (veiculo === "Parati" && motorizacao === "1.0 16V AT Aspirado")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111500! \n");
}

//Modelo Gol G3 1.0 16V Turbo EA111
else if (veiculo === "Gol" && motorizacao === "EA111 1.0 16V Turbo")
{
   alert("O código do Kit de Sincronismo do Gol G3 1.0 16V Turbo EA111 é o 111500! \n");
}

//Modelo Polo Classic EA111 1.0 16V aspirado AT
else if (veiculo === "Polo" && motorizacao === "EA111 1.0 16V aspirado AT")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111500! \n");
}

//Modelo Golf G7 1.4 16V turbo
else if (veiculo === "Golf" && motorizacao === "1.4 16V turbo")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

// Modelo Fusca EA888 1ª e 2ª geração 2.0 16V (12-13)
else if (veiculo === "Fusca" && motorizacao === "EA888 2.0 16V (12-13)")
{
   alert("O código do Kit de Sincronismo do Fusca EA888 1ª e 2ª geração 2.0 16V (12-13) é o 111502! \n");
}

//Modelo Jetta G6 EA888 1ª geração e 2ª geração 2.0 16V (11-13)
else if (veiculo === "Jetta" && motorizacao === "EA888 2.0 16V")
{
   alert("O código do Kit de Sincronismo do Jetta G6 EA888 1ª geração e 2ª geração 2.0 16V (11-13) é o 111502! \n");
}

//Modelo T-Cross EA211 1.4 turbo
else if (veiculo === "T-Cross" && motorizacao === "EA211 1.4 turbo")
{
   alert("O código do Kit de Sincronismo do T-Cross EA211 1.4 turbo é o 111501! \n");
}

//Modelo Virtus 22> EA211 1.0 turbo 170TSI
else if (veiculo === "Virtus" && motorizacao === "EA211 1.0 turbo 170TSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Nivus 2020> 1.0 turbo TSI 12V 3cil
else if (veiculo === "Nivus" && motorizacao === "1.0 turbo TSI 12V 3cil")
{
   alert("O código do Kit de Sincronismo do Nivus 2020> 1.0 turbo TSI 12V 3cil é o 111501! \n");
}

//Modelo Gol G2 1.0 16V AT Aspirado EA111
 if (veiculo === "Gol" && motorizacao === "EA111 1.0 16V AT Aspirado")
{
   alert("O código do Kit de Sincronismo do Gol G2 1.0 16V AT Aspirado EA111 é o 111500! \n");
}

//Modelo Parati G2 1.0 16V AT Aspirado
else if (veiculo === "Parati" && motorizacao === "1.0 16V AT Aspirado")
{
   alert("O código do Kit de Sincronismo do Parati G2 1.0 16V AT Aspirado é o 111500! \n");
}

//Modelo Gol G3 1.0 16V Turbo EA111
else if (veiculo === "Gol" && motorizacao === "EA111 1.0 16V Turbo")
{
   alert("O código do Kit de Sincronismo do Gol G3 1.0 16V Turbo EA111 é o 111500! \n");
}

//Modelo Polo Classic EA111 1.0 16V aspirado AT
 if (veiculo === "Polo" && motorizacao === "EA111 1.0 16V aspirado AT")
{
   alert("O código do Kit de Sincronismo do Polo Classic EA111 1.0 16V aspirado AT é o 111500! \n");
}

//Modelo Parati g3 1.0 ea111 16v Aspirado AT
else if (veiculo === "Parati" && motorizacao === "1.0 16V AT Aspirado")
{
   alert("O código do Kit de Sincronismo do Parati G3 1.0 16V Aspirado EA111 é o 111500! \n");
}

//Modelo Parati G3 1.0 16V turbo
else if (veiculo === "Parati" && motorizacao === "1.0 16V turbo")
{
   alert("O código do Kit de Sincronismo do Parati G3 1.0 16V turbo é o 111500! \n");
}

//Modelo Tiguan Allspace 1.4 16v Turbo
else if (veiculo === "Tiguan" && motorizacao === "1.4 16V Turbo")
{
   alert("O código do Kit de Sincronismo do Tiguan Allspace 1.4 16V Turbo é o 111501! \n");
}

//Modelo Tiguan  1.4 16v Turbo
else if (veiculo === "Tiguan" && motorizacao === "1.4 16V Turbo")
{
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Golf Variant 1.4 16V Turbo
 if (veiculo === "Golf" && motorizacao === "1.4 16V Turbo")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}
}

//Modelo Virtus GTS 1.4 16V
else if (veiculo === "Virtus" && motorizacao === "1.4 16V")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
   target="_blank" href="https://www.ravenferramentas.com.br/produto/111501-kit-de-sincronismo-para-motores-1-0-e-1-4-16v-turbo-e-aspirado-vw-gol-fusca-polo-crossfox-spacefox-saveiro-virtus-golf-tiguan-e-outros" rel="noopener noreferrer">Clique aqui para comprar o kit de sincronismo para motores 1.0 e 1.4 16V turbo e aspirado VW Gol, Fusca, Polo, CrossFox, SpaceFox, Saveiro, Virtus, Golf, Tiguan e outros.</a>
}

//Modelo Nivus GTS
else if (veiculo === "Nivus" && motorizacao === "1.0 turbo TSI 12V 3cil")
{
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Polo GTS
 if (veiculo === "Polo" && motorizacao === "1.0 16V aspirado AT")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}


//Modelo CrossFox 1.6 16V MsI
else if (veiculo === "CrossFox" && motorizacao === "1.6 16V MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo SpaceFox 1.6 MSI
else if (veiculo === "SpaceFox" && motorizacao === "1.6 MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Space Cross 1.6 MSI
else if (veiculo === "Space Cross" && motorizacao === "1.6 MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Saveiro G6
else if (veiculo === "Saveiro" && motorizacao === "1.6 16V MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Virtus 1.6 16V MSI
else if (veiculo === "Virtus" && motorizacao === "1.6 16V MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Golf G7 1.6 16V MSII
else if (veiculo === "Golf" && motorizacao === "1.6 16V MSII")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}

//Modelo Voyage G6 1.6 16V MSI
else if (veiculo === "Voyage" && motorizacao === "1.6 16V MSI")
{
   alert("O código do Kit de Sincronismo do %s %s %s é o 111501! \n");
}
}


























// se o valor do input for vazio, exibe um alerta solicitando que o usuário insira um modelo de veículo válido e não adiciona um item vazio à lista de veículos.
if (veiculo === "") {
    alert("Por favor, insira um modelo de veículo válido.");
    listaVeiculos.removeChild(novoveiculo);
}
}

