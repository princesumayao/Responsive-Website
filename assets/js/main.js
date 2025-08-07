/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close')

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

if (navClose) {
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show-menu')
}

navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== GSAP ANIMATION ===============*/
gsap.from('.home__points', 1.5, {opacity: 0, y: -300, delay: .2})
gsap.from('.home__rocket', 1.5, {opacity: 0, y: 300, delay: 1.4})
gsap.from('.home__planet-1', 1.5 ,{opacity: 0, x: -200, delay: .8})
gsap.from('.home__planet-2', 1.5, {opacity: 0, x: 200, delay: 1})
gsap.from('.home__planet-3', 1.5 ,{opacity: 0, x: 100, delay: 1.3})
gsap.from('.home__planet-4', 1.5 ,{opacity: 0, y: -500, delay: 1.3})
gsap.from('.home__planet-astro', 1.5 ,{opacity: 0, y: -500, delay: 1.3})
gsap.from('.home__cloud-1', 1.5, {opacity: 0, y: 200, delay: 1.2})
gsap.from('.home__cloud-2', 1.5 ,{opacity: 0, x: 200, delay: 1.3})
gsap.from('.home__content', 1.5 ,{scale: 0, delay: 1.4})
gsap.from('.home__title img', 1.5 ,{opacity: 0, x: 100, delay: 1.6})
gsap.from('.box', 1.5 ,{scale: 0, delay: 1.4})
gsap.from('.bordor', 1.5 ,{opacity: 0, x: -100, delay: 1.6})
gsap.from('.info', 1.5 ,{opacity: 0, delay: 3})
gsap.from('.bordor-1', 1.5 ,{opacity: 0, x: 100, delay: 1.6})
gsap.from('.info-1', 1.5 ,{opacity: 0, delay: 3})
gsap.from('.bordor-2', 1.5 ,{opacity: 0, x: -100, delay: 1.6})
gsap.from('.info-2', 1.5 ,{opacity: 0, delay: 3})
gsap.from('.bordor-3', 1.5 ,{opacity: 0, x: 100, delay: 1.6})
gsap.from('.info-3', 1.5 ,{opacity: 0, delay: 3})
gsap.from('.bordor-4', 1.5 ,{opacity: 0, x: -100, delay: 1.6})
gsap.from('.info-4', 1.5 ,{opacity: 0, delay: 3})
gsap.from('.top-text', 1.5 ,{opacity: 0, delay: 1})
gsap.from('#slides', 1.5, {opacity: 0, delay: 1})
gsap.from('#bullets', 1.5, {opacity: 0, delay: 1})
gsap.from('#controls', 1.5, {opacity: 0, delay: 2})


function run() {
    let htmlCode = document.getElementById("html-code").value;
    let output = document.getElementById("output")
    
    output.contentDocument.body.innerHTML = htmlCode;
}

function runs() {
  let htmlCodee = document.getElementById("htmls-code").value;
  let cssCode = document.getElementById("css-code").value;
  let outputs = document.getElementById("output")
  
  output.contentDocument.body.innerHTML = htmlCodee + "<style>" + cssCode + "</style>";
}

function checkAnswer() {
    var answer = document.getElementById("answerInput").value.trim();
    var correctAnswer = "<p>omsim!</p>";
    var resultDisplay = document.getElementById("result");
    let result = document.getElementById("result")

    if (answer === correctAnswer) {
      resultDisplay.innerText = "Correct!";
      resultDisplay.className = "correct";
      result.contentDocument.body.innerHTML = '<h1 style=" color: #fff; margin-left: 30%; margin-top: 15%; font-face: "verdana";">Goodjob tho!<h1>';
    } else {
      resultDisplay.innerText = "";
      resultDisplay.className = "";
      result.contentDocument.body.innerHTML = "";
    }
  }

  function checkAnswerCSS() {
    var answerCSS = document.getElementById("answerInputsa").value.trim();
    var correctAnswerCSS = "margin-left: 20px;";
    var correctAnswerCSS1 = "margin-left:20px;";
    var resultDisplayCSS = document.getElementById("resultCSS");
    let resultCSS = document.getElementById("resultCSS")

    if (answerCSS === correctAnswerCSS || answerCSS === correctAnswerCSS1) {
      resultDisplayCSS.innerText = "Correct!";
      resultDisplayCSS.className = "correct";
      resultCSS.contentDocument.body.innerHTML = '<h1 style=" color: #fff; margin-left: 30%; margin-top: 15%; font-face: "verdana";">Goodjob tho!<h1>';
    } else {
      resultDisplayCSS.innerText = "";
      resultDisplayCSS.className = "";
      resultCSS.contentDocument.body.innerHTML = "";
    }
  }