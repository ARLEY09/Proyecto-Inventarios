/*
1. Crear un Inventario  
Crea un arreglo llamado inventario que contenga los siguientes productos (usa objetos 
con las propiedades: nombre, codigo, cantidad, precio):  
• Producto 1: Televisor 4K, código: TV001, cantidad: 10, precio: 300  
• Producto 2: Auriculares Bluetooth, código: AU002, cantidad: 2, precio: 50  
• Producto 3: Smartphone, código: SP003, cantidad: 0, precio: 500  
• Producto 4: Laptop, código: LP004, cantidad: 15, precio: 800
*/


//Declarando Arreglo

let inventario=[
    {produto: "Televisor 4K", codigo: "TV001", cantidad: 10, precio: 300},
    {produto: "Auriculares Bluetooth", codigo: "AU002", cantidad: 2, precio: 50},
    {produto: "Smartphone", codigo: "SP003", cantidad: 0, precio: 500},
    {produto: "Laptop", codigo: "LP004", cantidad: 15, precio: 800}
];


//FUNCIONES RECURSIVAS
function MostrarProductos(){
    let productos=""
    inventario.forEach(inv =>{
        productos+= `📦Codigo: ${inv.codigo}   Producto: ${inv.produto}\n`
    })
    return productos;
}


////////////////////////////////////////////////////////////////////////////////
/////////////////////////////  FUNCIONES PRINCIPALES  //////////////////////////
////////////////////////////////////////////////////////////////////////////////


function Stock(){
    let stock=""

    inventario.forEach(inv =>{
        if(inv.cantidad==0){
            stock+= `📦Producto: ${inv.produto}\nCodigo: ${inv.codigo}\nCantidad: ${inv.cantidad}\nPrecio: $${inv.precio}\n🔴Producto Agotado\n\n`
        }else if(inv.cantidad>0 && inv.cantidad<=5){
            stock+= `📦Producto: ${inv.produto}\nCodigo: ${inv.codigo}\nCantidad: ${inv.cantidad}\nPrecio: $${inv.precio}\n🟡Proximo a agotarse\n\n`
        }else if(inv.cantidad>5){
            stock+= `📦Producto: ${inv.produto}\nCodigo: ${inv.codigo}\nCantidad: ${inv.cantidad}\nPrecio: $${inv.precio}\n🟢En stock\n\n`
        }
    })
    alert(stock)
}

function ActualizarStock(){
    let codigoBuscar= prompt("♻️ACTUALIZAR STOCK\n"+MostrarProductos()+"\nIngresa el codigo del producto:")
    inventario.forEach(inv=>{
        if(inv.codigo == codigoBuscar){
            inv.cantidad = parseInt(prompt(`♻️ACTUALIZAR STOCK\n\n📦Codigo: ${inv.codigo}\nProducto: ${inv.produto}\nCantidad: ${inv.cantidad}\n\nIngrese el nuevo stock de producto:`))
            alert(`♻️ACTUALIZAR STOCK\n\n📦Codigo: ${inv.codigo}\nProducto: ${inv.produto}\nCantidad: ${inv.cantidad}\n\nSTOCK ACTUALIZADO ✅`)
        }
    })
}