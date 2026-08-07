const SaveManager = {


    key: "dontLetItGo_save",



    getDefault(){


        return {

            unlockedLevel: 1,

            stars: {},

            bestScores: {}

        };


    },





    load(){


        const saved =
            localStorage.getItem(
                this.key
            );



        if(!saved){

            return this.getDefault();

        }



        return JSON.parse(saved);


    },





    save(data){


        localStorage.setItem(

            this.key,

            JSON.stringify(data)

        );


    },





    isLevelUnlocked(levelId){


        const data =
            this.load();



        return (
            levelId <= data.unlockedLevel
        );


    },





    getStars(levelId){


        const data =
            this.load();



        return (
            data.stars[levelId]
            || 0
        );


    },





    completeLevel(
        levelId,
        stars,
        score
    ){



        const data =
            this.load();




        // بهترین ستاره

        if(
            !data.stars[levelId]
            ||
            stars > data.stars[levelId]
        ){

            data.stars[levelId] =
                stars;

        }





        // بهترین امتیاز

        if(
            !data.bestScores[levelId]
            ||
            score > data.bestScores[levelId]
        ){

            data.bestScores[levelId] =
                score;

        }





        // باز کردن مرحله بعد

        if(
            levelId === data.unlockedLevel
        ){


            data.unlockedLevel =
                Math.min(

                    LEVELS.length,

                    levelId + 1

                );


        }



        this.save(data);



    }



};