document.getElementById('hideButton').addEventListener('click', function() {
    const setka = document.querySelector('.slider');
    const btnText = this.querySelector('p');
    
    if (setka.classList.contains('hidden')) 
    {
        setka.classList.remove('hidden');
        btnText.textContent = 'Свернуть';
    } 

    else {
        setka.classList.add('hidden');
        btnText.textContent = 'Развернуть';
    }
});

document.getElementById('otpavButton').addEventListener('click', function() {
    alert("Сообщение отправлено")
});

    const slides = document.querySelector('.slides');

    const slideCount = 3;

    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');

    let currentIndex = 0; 
    function goToSlide(index) {
        if (index < 0) {
            index = slideCount - 1; 
        } else if (index >= slideCount) {
            index = 0; 
        }

        currentIndex = index; 
        slides.style.transform = `translateX(${-index * 345}px)`; 
    }

    prevButton.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    nextButton.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });

    goToSlide(0);


const slides2 = document.querySelector('.slaides2');
const prevButton2 = document.querySelector('.prev2');
const nextButton2 = document.querySelector('.next2');

const slideCount2 = 3;

let currentIndex2 = 0; 

function goToSlide2(index) {
    if (index < 0) {
        index = slideCount2 - 1; 
    } else if (index >= slideCount2) {
        index = 0; 
    }

    currentIndex2 = index; 
    slides2.style.transform = `translateX(${-index * 400}px)`;
}

prevButton2.addEventListener('click', () => {
    goToSlide2(currentIndex2 - 1);
});

nextButton2.addEventListener('click', () => {
    goToSlide2(currentIndex2 + 1);
});

goToSlide2(0);

const slides3 = document.querySelector('.slaides3');
const prevButton3 = document.querySelector('.prev3');
const nextButton3 = document.querySelector('.next3');

const slideCount3 = 2;

let currentIndex3 = 0; 

function goToSlide3(index) {
    if (index < 0) {
        index = slideCount3 - 1; 
    } else if (index >= slideCount3) {
        index = 0; 
    }

    currentIndex3 = index; 
    slides3.style.transform = `translateX(${-index * 375}px)`; 
}

prevButton3.addEventListener('click', () => {
    goToSlide3(currentIndex3 - 1);
});

nextButton3.addEventListener('click', () => {
    goToSlide3(currentIndex3 + 1);
});

goToSlide3(0);