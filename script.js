function getQuote() {
    quoteArray = [
        "If more of us valued food and cheer and song above hoarded gold, it would be a merrier world. -J.R.R. Tolkien",
        "With great power comes great responsibility. -Stan Lee",
        "Carry out a random act of kindness, with no expectation of reward, safe in the knowledge that one day someone might do the same for you. -Princess Diana",
        "Always believe in yourself. Do this and no matter where you are, you will have nothing to fear. -Hayao Miyazaki",
        "The only way out is through. -Robert Frost",
        "Dreams are extremely important. You can’t do it unless you imagine it. -George Lucas",
        "Every dream begins with a dreamer. -Harriet Tubman",
        "Injustice anywhere is a threat to justice everywhere. -Martin Luther King Jr.",
        "With a positive attitude, you can be anything you want to be. -Selena Quintanilla",
        "One person can make a difference, and everyone should try. -John F. Kennedy"
    ];

    const randomNum  = Math.floor(Math.random() * quoteArray.length);
    alert(quoteArray[randomNum]);

}
