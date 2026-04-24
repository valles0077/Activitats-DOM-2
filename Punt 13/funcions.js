function agregar() {
    let elemento = document.createElement('ul')
    let texto = document.createTextNode('Text')
    elemento.appendChild(texto)
    let obj = document.getElementById('lista')
    obj.appendChild(elemento)
}