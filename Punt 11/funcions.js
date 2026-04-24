let comptador = 1

function agregar() {
    let nt = document.createTextNode('Nou text ' + comptador + '-')
    let nparrafo = document.getElementById('llista')
    nparrafo.appendChild(nt)
    contador++
}