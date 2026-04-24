function inserirAlPrincipi() {
    let elemento = document.createElement('p')
    let nodotexto = document.createTextNode('Paràgraf al principi')
    elemento.appendChild(nodotexto)
    let puntero = document.getElementById('p1')
    let pa = document.getElementById('parrafos')
    pa.insertBefore(elemento, puntero)
}