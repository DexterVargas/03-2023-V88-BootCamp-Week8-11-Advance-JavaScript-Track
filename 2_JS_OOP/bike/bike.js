/**
 * -----------------------ES6
 */
class Bike{
    constructor(price, max_speed) {
        this.price = price;
        this.max_speed = max_speed;
        this.miles = 0;
    }
    displayinfo(){
        console.log('Bike priced @ '+this.price+' . It can go like kazzzummm with the maximum speed of '+this.max_speed+' . The Bike total miles driven is '+this.miles);
        return this;
    }
    drive(){
        console.log('Driving');
        this.miles += 10;
        return this;
    }
    reverse(){
        if (this.miles>=5) {
            console.log('Reversing');
            this.miles -=5;
        }else{
            console.log('Reversing but no Miles to reduce. Manual Reverse only.');
        }
        return this;
    }
}
let driver1 = new Bike(80000,'115 kph')
console.log('Driver 1 Go!>>>>>>>>>>>>');
driver1.drive().drive().drive().reverse().displayinfo();

let driver2 = new Bike(130000,'145 kph')
console.log('Driver 2 Go!>>>>>>>>>>>>');
driver2.drive().drive().reverse().reverse().displayinfo();

let driver3 = new Bike(450000,'245 kph')
console.log('Driver 3 Go!>>>>>>>>>>>>');
driver3.reverse().reverse().reverse().displayinfo();


/**
 * -----------------------ES7
 */

function Bikes(price, max_speed) {
    this.price = price;
    this.max_speed = max_speed;
    this.miles = 0;

    this.displayinfo = function(){
        console.log('Bike priced @ '+this.price+' . It can go like kazzzummm with the maximum speed of '+this.max_speed+' . The Bike total miles driven is '+this.miles);
        return this;
    }
    this.drive = function(){
        console.log('Driving');
        this.miles += 10;
        return this;
    }
    this.reverse = function(){
        if (this.miles>=5) {
            console.log('Reversing');
            this.miles -=5;
        }else{
            console.log('Reversing but no Miles to reduce. Manual Reverse only.');
        }
        return this;
    }
}

let driver1_ES5 = new Bikes(80000,'115 kph')
console.log('Driver 1 Go!>>>>>>>>>>>>');
driver1_ES5.drive().drive().drive().reverse().displayinfo();

let driver2_ES5 = new Bikes(130000,'145 kph')
console.log('Driver 2 Go!>>>>>>>>>>>>');
driver2_ES5.drive().drive().reverse().reverse().displayinfo();

let driver3_ES5 = new Bikes(450000,'245 kph')
console.log('Driver 3 Go!>>>>>>>>>>>>');
driver3_ES5.reverse().reverse().reverse().displayinfo();

