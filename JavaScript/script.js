class imc{
    constructor(peso, altura){
        this.peso = peso;
        this.altura = altura;
    }

    calcularIMC(){
        const imc = this.peso / (this.altura * this.altura);
        return imc.toFixed(2);
    }

    Categoria(){
        const imc = this.calcularIMC();
        let categoria = '';

        if(imc < 18.5){
            categoria = 'Bajo peso';
        }   else if(imc >= 18.5 && imc < 24.9){
            categoria = 'Peso normal';
        } else if(imc >= 25 && imc < 29.9){
            categoria = 'Sobrepeso';
        } else {
            categoria = 'Obesidad';
        }   
        return categoria;
    }

    imgCategoria(){
        const imc = this.calcularIMC();
        let img = '';

            if(imc < 18.5){
            img = 'img/bajo.png'; 
        }   else if(imc >= 18.5 && imc < 24.9){
            img = 'img/normal.png'; 
        } else if(imc >= 25 && imc < 29.9){
            img = 'img/sobrepeso.png'; 
        } else {
            img = 'img/obeso.png'; 
        }   
        return img;
    }

    Resultados(){
        const imc = this.calcularIMC();
        const categoria = this.Categoria();
        const img = this.imgCategoria();
        
        return `Peso: <strong> ${this.peso} kg </strong> <br>
                Altura: <strong> ${this.altura} m </strong> <br>
                IMC: <strong> ${imc} </strong> <br>
                Categoría: <strong> ${categoria} </strong> <br>
                <br>
                <img src="${img}" alt="Imagen de categoría IMC" width="150">`;
    }
}


document.getElementById('datos').addEventListener("submit", function(e){
    e.preventDefault();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    const objIMC = new imc(peso, altura);   
    document.getElementById('resultados').innerHTML = objIMC.Resultados();
});