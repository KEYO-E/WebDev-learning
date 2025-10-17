let questions = document.getElementsByClassName('question');

for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener('click', function() {
        this.classList.toggle('active');
    });
}

