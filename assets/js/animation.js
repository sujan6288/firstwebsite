/* =========================================
   LETTER BY LETTER FALLING ANIMATION
   ========================================= */


/*
 * Elements whose text will be animated.
 */
const textElements = document.querySelectorAll(
    "header h1, nav a, h2, h3, #about p"
);


let totalLetters = 0;


textElements.forEach(function (element) {

    /*
     * Don't animate the same element twice.
     */
    if (element.dataset.animated === "true") {
        return;
    }

    element.dataset.animated = "true";


    /*
     * Get the original text.
     *
     * trim() removes the unwanted spaces/newlines
     * before and after the paragraph.
     */
    const text = element.textContent.trim();


    /*
     * Remove the original text.
     */
    element.textContent = "";


    /*
     * Split the text into words.
     *
     * This is the important part.
     */
    const words = text.split(/\s+/);


    words.forEach(function (word, wordIndex) {

        /*
         * Create a container for the whole word.
         *
         * This prevents the browser from breaking
         * a word between letters.
         */
        const wordSpan = document.createElement("span");

        wordSpan.classList.add("fall-word");


        /*
         * Create each letter separately.
         */
        for (let i = 0; i < word.length; i++) {

            const letter = word[i];

            const letterSpan =
                document.createElement("span");


            letterSpan.classList.add("fall-letter");


            letterSpan.textContent = letter;


            /*
             * Random starting position.
             */
            const x =
                Math.floor(Math.random() * 500) - 250;


            const y =
                -(Math.floor(Math.random() * 500) + 300);


            /*
             * Random rotation.
             */
            const rotate =
                Math.floor(Math.random() * 30) - 15;


            /*
             * Animation speed.
             */
            const duration =
                1.4 + Math.random() * 0.5;


            /*
             * Small delay between letters.
             */
            const delay =
                totalLetters * 0.005;


            /*
             * Send the values to CSS.
             */
            letterSpan.style.setProperty(
                "--x",
                x + "px"
            );

            letterSpan.style.setProperty(
                "--y",
                y + "px"
            );

            letterSpan.style.setProperty(
                "--rotate",
                rotate + "deg"
            );

            letterSpan.style.setProperty(
                "--duration",
                duration + "s"
            );

            letterSpan.style.setProperty(
                "--delay",
                delay + "s"
            );


            /*
             * Add the letter to the word.
             */
            wordSpan.appendChild(letterSpan);


            totalLetters++;
        }


        /*
         * Add the complete word to the element.
         */
        element.appendChild(wordSpan);


        /*
         * Add a normal space after the word.
         */
        if (wordIndex < words.length - 1) {

            element.appendChild(
                document.createTextNode(" ")
            );

        }

    });

});

/* =========================================
   FLOWER SHOWER
   ========================================= */

function startFlowerShower() {

    const flowers = 180;

    for (let i = 0; i < flowers; i++) {

        const flower = document.createElement("span");

        flower.classList.add("flower");

        /* Flower */
        flower.textContent = "🌸";


        /* Random starting position */
        flower.style.left =
            Math.random() * 100 + "vw";


        /* Random sideways movement */
        flower.style.setProperty(
            "--flower-x",
            (Math.random() * 500 - 250) + "px"
        );


        /* Random rotation */
        flower.style.setProperty(
            "--flower-rotate",
            (Math.random() * 1080 - 540) + "deg"
        );


        /* Different starting times */
        flower.style.animationDelay =
            (Math.random() * 1.5) + "s";


        /* Random flower size */
        flower.style.fontSize =
            (18 + Math.random() * 22) + "px";


        document.body.appendChild(flower);


        /* Remove after animation */
        setTimeout(function () {
            flower.remove();
        }, 6500);

    }
}


/* Start flower shower */
setTimeout(function () {

    startFlowerShower();

}, 2200);