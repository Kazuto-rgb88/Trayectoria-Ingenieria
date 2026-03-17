let el = document.createElement('p');
el.innerText = 'Elemento creado';

document.body.append(el); // lo pone al final del body

el.remove();

document.body.prepend(el); // lo pone al inicio del body

let div = document.createElement(div);
div.innerText = 'Soy un texto';

el.replaceWith(div);

document.body.replaceChild(el, div);
document.body.removeChild(el);
document.body.apendChild(el);

// document.body.insertBefore(div, el);
document.body.insertAdjacentElement('beforebegin', div);
document.body.insertAdjacentElement('afterbegin', div);
document.body.insertAdjacentElement('beforeend', div);
document.body.insertAdjacentElement('afterend', div);
document.body.insertAdjacentHTML();
document.body.insertAdjacentText();