const UI = {


    menu:
        document.getElementById("menu"),


    gameScreen:
        document.getElementById("gameScreen"),


    complete:
        document.getElementById("complete"),


    levels:
        document.getElementById("levels"),


    levelTitle:
        document.getElementById("levelTitle"),


    stars:
        document.getElementById("stars"),


    finalScore:
        document.getElementById("finalScore"),


    endMessage:
        document.getElementById("endMessage"),


    nextButton:
        document.getElementById("nextButton"),


    timerEl:
        document.getElementById("timer"),


    scoreEl:
        document.getElementById("score"),


    init(){


        this.renderLevels();



        document
        .getElementById("nextButton")
        .onclick = ()=>{


            let next =
                Game.currentLevel.id + 1;



            if(next <= LEVELS.length){


                this.hideComplete();


                Game.start(next);


            }


        };




        document
        .getElementById("retryButton")
        .onclick = ()=>{


            this.hideComplete();


            Game.start(
                Game.currentLevel.id
            );


        };





        document
        .getElementById("menuButton")
        .onclick = ()=>{


            this.showMenu();


        };


    },





    renderLevels(){


        this.levels.innerHTML = "";



        LEVELS.forEach(level=>{


            let button =
                document.createElement(
                    "div"
                );



            button.className =
                "level";



            let unlocked =
                SaveManager
                .isLevelUnlocked(
                    level.id
                );



            if(!unlocked){

                button.classList.add(
                    "locked"
                );

            }




            let stars =
                SaveManager
                .getStars(
                    level.id
                );





            button.innerHTML = `


                <div class="level-number">

                    ${
                        unlocked
                        ?
                        level.id
                        :
                        "🔒"
                    }

                </div>


                <div>

                    ${level.name}

                </div>


                <div class="level-stars">

                    ${
                        "⭐".repeat(stars)
                    }

                </div>


            `;





            if(unlocked){


                button.onclick = ()=>{


                    this.hideMenu();


                    Game.start(
                        level.id
                    );


                };


            }




            this.levels.appendChild(
                button
            );


        });



    },





    showMenu(){


        this.complete
            .classList.add(
                "hidden"
            );


        this.gameScreen
            .classList.add(
                "hidden"
            );


        this.menu
            .classList.remove(
                "hidden"
            );



        this.renderLevels();


    },





    hideMenu(){


        this.menu
            .classList.add(
                "hidden"
            );


        this.gameScreen
            .classList.remove(
                "hidden"
            );


    },





    showComplete(
        stars,
        score
    ){



        this.stars.innerHTML =
            "⭐".repeat(stars);



        this.finalScore.innerHTML =
            `
            Score:
            <b>${score}</b>
            `;



        let isLast =
            Game.currentLevel &&
            Game.currentLevel.id >=
            LEVELS.length;



        if(this.nextButton){

            this.nextButton.style.display =
                isLast ? "none" : "";

        }



        if(this.endMessage){

            this.endMessage.style.display =
                isLast ? "" : "none";


            this.endMessage.innerText =
                isLast
                ?
                "🏆 Congratulations!" +
                " You beat every level!"
                :
                "";

        }



        this.complete
            .classList.remove(
                "hidden"
            );


    },





    hideComplete(){


        this.complete
            .classList.add(
                "hidden"
            );


    },





    setLevelTitle(name){


        this.levelTitle.innerText =
            name;


    },



    setTimer(seconds){


        if(this.timerEl){

            this.timerEl.innerText =
                seconds;

        }


    },



    setScore(score){


        if(this.scoreEl){

            this.scoreEl.innerHTML =
                "Score: " + score;

        }


    },



};