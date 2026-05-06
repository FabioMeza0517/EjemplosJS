function createElement(tag) {
    element = document.createElement(tag)
    element
    return element
}

function createElementWithText(tag, text) {
    element = createElement(tag)
    element.textContent = text
    document.body.appendChild(element)
}

function createImage () {
    img = createElement('img')
    img.src = src 
    img.alt = alt
}