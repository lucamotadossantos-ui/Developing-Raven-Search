/**
 * 1. DADOS (A nossa "Struct" / Banco de Dados)
 * Separamos o catálogo da lógica. Para adicionar novos carros, 
 * basta inserir uma nova linha aqui, sem mexer no resto do código.
 */
const catalogoRaven = [
    // --- Ferramenta 111500 ---
    { veiculo: "Gol", motorizacao: "EA111 1.0 16V", ferramenta: "111500", descricao: "Gol / Gol G2 1.0 16V" },
    { veiculo: "Gol", motorizacao: "EA111 1.0 16V AT Aspirado", ferramenta: "111500", descricao: "Gol G2 1.0 16V AT Aspirado EA111" },
    { veiculo: "Gol", motorizacao: "EA111 1.0 16V Turbo", ferramenta: "111500", descricao: "Gol G3 1.0 16V Turbo EA111" },
    { veiculo: "Parati", motorizacao: "1.0 16V AT Aspirado", ferramenta: "111500", descricao: "Parati G2/G3 1.0 16V AT Aspirado" },
    { veiculo: "Parati", motorizacao: "1.0 16V turbo", ferramenta: "111500", descricao: "Parati G3 1.0 16V turbo" },
    { veiculo: "Polo", motorizacao: "EA111 1.0 16V aspirado AT", ferramenta: "111500", descricao: "Polo Classic EA111 1.0 16V aspirado AT" },

    // --- Ferramenta 111502 ---
    { veiculo: "Fusca", motorizacao: "EA888 2.0 16V", ferramenta: "111502", descricao: "Fusca EA888 1ª/2ª ger. 2.0 16V (12-13)" },
    { veiculo: "Jetta", motorizacao: "EA888 2.0 16V", ferramenta: "111502", descricao: "Jetta G6 EA888 1ª/2ª ger. 2.0 16V (11-13)" },

    // --- Ferramenta 111501 ---
    { veiculo: "Gol", motorizacao: "EA211 1.0 12V", ferramenta: "111501", descricao: "Gol 1.0 12V" },
    { veiculo: "Gol", motorizacao: "EA211 1.0 EA211 MPI 3cils.", ferramenta: "111501", descricao: "VW Gol G6 1.0 EA211 MPI 3cils." },
    { veiculo: "Up", motorizacao: "EA211 1.0 12V", ferramenta: "111501", descricao: "Up EA211 1.0 12V (TSI/MPI)" },
    { veiculo: "Fox", motorizacao: "EA211 1.0 12V MPI", ferramenta: "111501", descricao: "Fox / Fox Bluemotion 1.0 12V MPI" },
    { veiculo: "Fox", motorizacao: "EA211 1.0 12V 3cils.", ferramenta: "111501", descricao: "Fox (15-18) EA211 1.0 12V 3cils." },
    { veiculo: "Polo", motorizacao: "EA211 1.0 12V MPI", ferramenta: "111501", descricao: "Polo G6 / Polo Track 1.0 12V MPI" },
    { veiculo: "Polo", motorizacao: "1.0 16V aspirado AT", ferramenta: "111501", descricao: "Polo GTS" },
    { veiculo: "Tera", motorizacao: "1.0 TSi Turbo 2025>", ferramenta: "111501", descricao: "Tera 1.0 TSi Turbo 2025>" },
    { veiculo: "Voyage", motorizacao: "EA211 1.0 12V MPI", ferramenta: "111501", descricao: "Voyage G6(16-22) EA211 MPi" },
    { veiculo: "Voyage", motorizacao: "1.6 16V MSI", ferramenta: "111501", descricao: "Voyage G6 1.6 16V MSI" },
    { veiculo: "Golf", motorizacao: "EA211 1.0 12V TSI", ferramenta: "111501", descricao: "Golf MK7 (16-17) TSI EA211 1.0 12V turbo" },
    { veiculo: "Golf", motorizacao: "1.4 16V turbo", ferramenta: "111501", descricao: "Golf G7 / Variant 1.4 16V turbo" },
    { veiculo: "Golf", motorizacao: "1.6 16V MSII", ferramenta: "111501", descricao: "Golf G7 1.6 16V MSII" },
    { veiculo: "T-Cross", motorizacao: "EA211 1.0 12V 3cils.", ferramenta: "111501", descricao: "T-Cross EA211 1.0 12V 3cils." },
    { veiculo: "T-Cross", motorizacao: "EA211 1.4 turbo", ferramenta: "111501", descricao: "T-Cross EA211 1.4 turbo" },
    { veiculo: "Nivus", motorizacao: "1.0 turbo TSI 12V 3cil", ferramenta: "111501", descricao: "Nivus / Nivus GTS 1.0 turbo TSI" },
    { veiculo: "Virtus", motorizacao: "EA211 1.0 turbo 170TSI", ferramenta: "111501", descricao: "Virtus 22> EA211 1.0 turbo 170TSI" },
    { veiculo: "Virtus", motorizacao: "1.4 16V", ferramenta: "111501", descricao: "Virtus GTS 1.4 16V" },
    { veiculo: "Virtus", motorizacao: "1.6 16V MSI", ferramenta: "111501", descricao: "Virtus 1.6 16V MSI" },
    { veiculo: "Tiguan", motorizacao: "1.4 16V Turbo", ferramenta: "111501", descricao: "Tiguan / Allspace 1.4 16V Turbo" },
    { veiculo: "CrossFox", motorizacao: "1.6 16V MSI", ferramenta: "111501", descricao: "CrossFox 1.6 16V MSI" },
    { veiculo: "SpaceFox", motorizacao: "1.6 MSI", ferramenta: "111501", descricao: "SpaceFox 1.6 MSI" },
    { veiculo: "Space Cross", motorizacao: "1.6 MSI", ferramenta: "111501", descricao: "Space Cross 1.6 MSI" },
    { veiculo: "Saveiro", motorizacao: "1.6 16V MSI", ferramenta: "111501", descricao: "Saveiro G6 1.6 16V MSI" }
];

/**
 * 2. LÓGICA DE BUSCA
 * Função limpa, responsável apenas por pegar o input, buscar na "Struct" e renderizar.
 */
function vehicledata() {
    // Captura dos elementos do DOM
    const inputVeiculoEl = document.getElementById("Inputmodelo");
    const inputMotorizacaoEl = document.getElementById("Inputmotorizacao");
    
    // Remove espaços em branco nas pontas e padroniza para evitar erros de digitação
    const veiculo = inputVeiculoEl.value.trim();
    const motorizacao = inputMotorizacaoEl.value.trim();

    // Validação de entrada vazia (Early Return Pattern)
    if (!veiculo || !motorizacao) {
        alert("Por favor, preencha o modelo do veículo e a motorização de forma válida.");
        return; 
    }

    // Exibe no console e no DOM (conforme seu código original)
    console.log(`Buscando: ${veiculo} - ${motorizacao}`);
    inputVeiculoEl.textContent = veiculo;
    inputMotorizacaoEl.textContent = motorizacao;

    // A MÁGICA ACONTECE AQUI: Busca no array de objetos
    // Convertendo para minúsculas (toLowerCase) para garantir que a busca não falhe se o usuário digitar "GOL" ou "gol"
    const resultado = catalogoRaven.find(item => 
        item.veiculo.toLowerCase() === veiculo.toLowerCase() && 
        item.motorizacao.toLowerCase() === motorizacao.toLowerCase()
    );

    // Tratamento do resultado
    if (resultado) {
        // Uso de Template Literals (Crase) para interpolar variáveis no texto
        alert(`O código do Kit de Sincronismo para ${resultado.descricao} é a ferramenta ${resultado.ferramenta}!`);
    } else {
        alert(`Nenhuma ferramenta específica encontrada para o modelo ${veiculo} com motor ${motorizacao}. Verifique as informações.`);
    }

    // Limpa os inputs para a próxima busca
    inputVeiculoEl.value = "";
    inputMotorizacaoEl.value = "";
}



     