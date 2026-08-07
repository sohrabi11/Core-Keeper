const LevelManager = {


    current:null,


    load(levelId){


        const level =
            LEVELS.find(
                x => x.id === levelId
            );



        if(!level){

            console.error(
                "Level not found:",
                levelId
            );

            return null;

        }



        this.current = level;


        return level;


    },





    getCurrent(){


        return this.current;


    },





    isLastLevel(){


        return (
            this.current.id === LEVELS.length
        );


    }



};