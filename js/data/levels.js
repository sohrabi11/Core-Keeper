const LEVELS = [

    {
        id: 1,

        name: "Breeze",

        type: "wind",

        duration: 15,

        arenaRadius: 190,

        windPower: 50,

        windChangeTime: 4
        ,hint: "Learn to ride the breeze"
    },



    {
        id: 2,

        name: "Cross Wind",

        type: "rotatingWind",

        duration: 20,

        arenaRadius: 180,

        windPower: 80,

        windChangeTime: 2
        ,hint: "The wind keeps turning"
    },



    {
        id: 3,

        name: "Tiny Room",

        type: "smallArena",

        duration: 25,

        arenaRadius: 120,

        windPower: 60,

        windChangeTime: 3
        ,hint: "A smaller target, tighter control"
    },



    {
        id: 4,

        name: "Moving Zone",

        type: "movingZone",

        duration: 30,

        arenaRadius: 150,

        windPower: 70,

        zoneSpeed: 70
        ,hint: "Keep up with the drifting arena"
    },



    {
        id: 5,

        name: "Storm",

        type: "storm",

        duration: 35,

        arenaRadius: 150,

        stormPower: 120,

        windCount: 4
        ,hint: "Survive shifting storm gusts"
    },



    {
        id: 6,

        name: "Gravity",

        type: "gravity",

        duration: 40,

        arenaRadius: 160,

        gravityPower: 150
        ,hint: "A strange pull bends your path"
    },



    {
        id: 7,

        name: "Blackout",

        type: "blackout",

        duration: 45,

        arenaRadius: 150,

        windPower: 130,

        hideWind:true
        ,hint: "Trust your instincts in the dark"
    },



    {
        id: 8,

        name: "Obstacles",

        type: "obstacles",

        duration: 50,

        arenaRadius: 150,

        obstacleCount: 6,

        windPower:100
        ,hint: "Dodge the glowing hazards"
    },



    {
        id: 9,

        name: "Twin Balls",

        type: "dualBall",

        duration: 60,

        arenaRadius: 160,

        windPower:120
        ,hint: "Protect both spheres"
    },



    {
        id: 10,

        name: "Chaos",

        type: "chaos",

        duration:90,

        arenaRadius:130,

        windPower:180,

        gravityPower:100,

        obstacleCount:8,

        stormPower:150
        ,hint: "Everything is happening at once"
    }

];
