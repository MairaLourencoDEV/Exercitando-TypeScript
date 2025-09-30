/*class ContaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    //Método público para expor controle
    public getSaldo() {
        return this.saldo;
    }
}

//Instanciando uma classe e criando um objeto
const conta = new ContaBancaria(1000);
console.log(conta.getSaldo);*/

class Car {
    color: string;
    year: number;
    model: string;
    make: string;

    constructor(color: string, year: number, model: string, make: string){
        this.color = color;
        this.year = year;
        this.model = model;
        this.make = make;
    }
}

const firstCar = new Car ("dark", 2024, "Territory", "Ford");
console.log(firstCar);
const secondCar = new Car ("white", 2024, "Aircross", "Citroem");
console.log(secondCar);