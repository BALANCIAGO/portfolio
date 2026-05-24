const hiddenElements = document.querySelectorAll('.hidden');

function showElements(){

    hiddenElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){
            el.classList.add('show');
        }

    });

}

window.addEventListener('scroll', showElements);

showElements();