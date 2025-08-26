/**
 * For this challenge, your tasks are to finish designing three classes: World, City, and Citizen.

For this task, finish the code below so that:
    -the program successfully creates a 'world' object
    -the program successfully adds 100 cities into the world object using add_city method.
    ✅-your program should create these cities with random city name that's 5 characters long and composed of alphabets (use lowercase).
    ✅-when a new city is created, it automatically adds 50 citizens to the city, with each citizen having a random age between 0 to 100.

 */


/**
 * World class needs to have
    ✅-a method called add_city - where you can pass the city name and it adds to its list
    ✅-an attribute called cities - where this would be an array containing all the city object
    ✅-constructor(num) - that creates num number of cities. for example new World(50) should create 50 new cities and store this.
    ✅-a method called random_city - where it pulls out a random city object
    ✅-a method called total_cities() - that returns the total number of cities in this world
 */
class World { 
    constructor(num){
        this.num = num;
        this.cities = [];   
        this.add_city();
    }
    add_city(){
        if (arguments[0]) {
            let new_World_City = new City(arguments[0]);
            this.cities.push(new_World_City);
        } else {
            for (let i = 0; i < this.num; i++) {
                let new_World_City = new City();
                this.cities.push(new_World_City);
            }
        }
    }
    random_city(){
        return this.cities[Math.floor(Math.random()*this.cities.length)];
    }

    total_cities(){
        return this.cities.length;
    }
}
/**
 * City needs to have
    ✅-constructor(name) - that creates a new city with the given 'name' or if 'name' is blank, it can automatically create a random city name that's 5 characters long and composed of lowercase alphabets.
    ✅-a method called add_citizen - where you can create a new citizen
    ✅-an attribute called citizens - where this would be an array containing all the citizen objects
 */
class City {
    constructor(name=null){
        if (name!=null) {
            this.name = name;
        } else {
            /**
             * randomly create city name with 5 chars. 
             * 5/vowels to reduce the possibility of having a city name will all consonant.
             * added (_)/space. a city can have two 
             */
            const alpha ='aaaaabcdeeeeefghiiiiijklmnooooopqrstuuuuuvwxyz ';
            let new_CityName = '';
            for (let i = 1; i <= 5; i++) {
                let generate = Math.floor(Math.random()*alpha.length);
                new_CityName+=alpha[generate];
            }
            this.name = new_CityName;
        } 
        //an attribute called citizens - where this would be an array containing all the citizen objects
        this.citizens = [];
        this.add_citizen();
    }
    //a method called add_citizen - where you can create a new citizen
    add_citizen(){
        for (let i = 1; i <= 50; i++) {
            let newCitizen = new Citizen(`Firstname${i} Lastname${i}`);
            //let newCitizenObjHolder = [{name: newCitizen.name, age: newCitizen.age}];
            //this.citizens.push(newCitizenObjHolder);
            this.citizens.push(newCitizen);
        }
        //return this;
    }
}

/**
 * Citizen needs to have
    ✅-a constructor
    ✅-when a new citizen is created, it needs to automatically assign a random age (between 0 to 100)
 */
class Citizen {
    constructor(name){ 
    this.name = name;
    this.age = Math.floor(Math.random()*100+1);
    }
    
}



/**
 * 
 */
// let newCity = new City('hackerhero');
// console.log(newCity.name);
// console.log(newCity.citizens);

// console.log('Age of first citizen in another random city: ',  newCity.citizens[0]);
// //create a world with 100 cities

//create a world with 100 cities
let world = new World(100);

//adds a new city called 'hackerhero'
world.add_city('hackerhero');

//should pull out a random city object within the world and log its value
console.log('Random city name: ', world.random_city().name);

//should pull out a random city object within the world and log its value
console.log('Age of first citizen in another random city: ',  world.random_city().citizens[0].age);

//should log 101 as there are 101  cities now
console.log('# of Cities: ', world.total_cities());


console.log(world.cities.length); //to return 101

console.log(world.random_city().name.length); //to return 5

console.log(typeof world.random_city().citizens[0].age) //to return number

console.log(world.total_cities()); //to return 101

let world2 = new World(50);

console.log(world2.cities.length); //to return 50

let world3 = new World(50); world3.add_city("seattle");

console.log(world3.cities.length); //to return 51
