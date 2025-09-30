export class Title {
    nome: string;
    anoDeLancamento: number;
    genero: string;
    duracaoEmMinutos: number;
    incluidoNoPlano: boolean;
    somaDasAvaliacoes: number;
    totalDasAvaliacoes: number;

    constructor(nome: string, anoDeLancamento: number, genero: string, duracaoEmMinutos: number, incluidoNoPlano: boolean, somaDasAvaliacoes: number, totalDasAvaliacoes: number){
        this.nome = nome;
        this.anoDeLancamento = anoDeLancamento;
        this.genero = genero;
        this.duracaoEmMinutos = duracaoEmMinutos;
        this.incluidoNoPlano = incluidoNoPlano;
        this.somaDasAvaliacoes = somaDasAvaliacoes;
        this.totalDasAvaliacoes = totalDasAvaliacoes;
    }
}
