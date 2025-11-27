const producto = {  
id: 123,  
nombre: "Auriculares inalámbricos ",  
precio: 120000,  
stock: 25,  
categoria: "Electrónica"  
}; 

const { nombre, precio, stock } = producto;
console.log(nombre) // "Auriculares inalámbricos"
console.log(precio) // "120000"
console.log(stock)  //"25"



  console.log(`El producto  ${nombre} cuesta ${precio} y quedan ${stock} en total` );
