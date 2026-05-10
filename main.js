let result = document.querySelector("h2");
let buttons = document.querySelectorAll("span");
for (let btn of buttons) {
    btn.addEventListener('click', () => {
        // Якщо натиснули на clear, то витерти весь текст
        // Якщо натиснули на del, то витерти останній символ
        // Якщо натиснули на =, то обчислити значення виразу
        // Якщо натиснули на будь-яку іншу кнопку, то додати її символ до тексту
        if (btn.innerHTML == 'clear') {
            console.log('Clear all text');
            result.innerHTML = '';
        } else if (btn.innerHTML == 'del') {
            console.log('Delete last symbol');
            let amount = result.innerHTML.length - 1;
            result.innerHTML = result.innerHTML.slice(0, amount);

        } else if (btn.innerHTML == '=') {
            console.log('Calculate');
            result.innerHTML = eval(result.innerHTML)
        } else {
        console.log('Other buttons');
         result.innerHTML+=btn.innerHTML
        }

    });
}