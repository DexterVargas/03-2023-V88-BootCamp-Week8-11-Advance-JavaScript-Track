/*
//ES5
function Circles(count){
    this.circle_count = count;
    this.position = 'absolute';
    this.width = 0;
    this.height = 0;
    this.top = 0;
    this.left = 0;
    this.bgcolor = '';
    this.update_position_circle_color = function (top, left, width_height, color) {
        this.width = width_height;
        this.height = width_height;
        this.top = top;
        this.left = left;
        this.bgcolor = color;
    }	
    this.draw_circles = function (canvas) {
        for (let i = 0; i < this.circle_count; i++) {

            const divPos = document.querySelector('#canvas').getBoundingClientRect();
            let circleSize = Math.random()*250;
            let rand_top_pos = Math.random()*divPos.height;
            let rand_left_pos = Math.random()*divPos.width;
            let top_pos = (rand_top_pos - divPos.top) - (circleSize/2);
            let left_pos = (rand_left_pos- divPos.left) - (circleSize/2);
            let rand_color = Math.floor(Math.random() * 3);
            const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
            
            this.update_position_circle_color(top_pos,left_pos,circleSize,color_list[rand_color]);

            let para = document.createElement('p');
            para.style.cssText = `
            position:${this.position}; 
            top:${this.top}px; 
            left:${this.left}px; 
            width:${this.width}px; 
            height:${this.height}px; 
            border-radius:50%; 
            background-color: ${this.bgcolor};
            z-index: -1;`;
            const rand_int = Math.random()*5000 + 3000;
            const circles =document.getElementById(canvas).appendChild(para);
            this.removeCircles(circles,rand_int);
        }
    }
    this.removeCircles= function(element, speed) {
        const ani_speed = Math.floor(Math.random() *10 +3)
        element.style.animation = `expand ${ani_speed}s`;
        setTimeout(() => {
            element.remove();
        }, speed);
    }
}
*/

/*
//ES5 with Proto
function Circles(count){
    this.circle_count = count;
    this.position = 'absolute';
    this.width = 0;
    this.height = 0;
    this.top = 0;
    this.left = 0;
    this.bgcolor = '';
}
Circles.prototype.update_position_circle_color = function (top, left, width_height, color) {
    this.width = width_height;
    this.height = width_height;
    this.top = top;
    this.left = left;
    this.bgcolor = color;
}	
Circles.prototype.draw_circles = function (canvas) {
    for (let i = 0; i < this.circle_count; i++) {

        const divPos = document.querySelector('#canvas').getBoundingClientRect();
        let circleSize = Math.random()*250;
        let rand_top_pos = Math.random()*divPos.height;
        let rand_left_pos = Math.random()*divPos.width;
        let top_pos = (rand_top_pos - divPos.top) - (circleSize/2);
        let left_pos = (rand_left_pos- divPos.left) - (circleSize/2);
        let rand_color = Math.floor(Math.random() * 3);
        const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
        
        this.update_position_circle_color(top_pos,left_pos,circleSize,color_list[rand_color]);

        let para = document.createElement('p');
        para.style.cssText = `
        position:${this.position}; 
        top:${this.top}px; 
        left:${this.left}px; 
        width:${this.width}px; 
        height:${this.height}px; 
        border-radius:50%; 
        background-color: ${this.bgcolor};
        z-index: -1;`;
        const rand_int = Math.random()*5000 + 3000;
        const circles =document.getElementById(canvas).appendChild(para);
        this.removeCircles(circles,rand_int);
    }
}
Circles.prototype.removeCircles= function(element, speed) {
    const ani_speed = Math.floor(Math.random() *10 +3)
    element.style.animation = `expand ${ani_speed}s`;
    setTimeout(() => {
        element.remove();
    }, speed);
}
*/

//ES6
class Circles{
    constructor(count){
        this.circle_count = count;
        this.position = 'absolute';
        this.width = 0;
        this.height = 0;
        this.top = 0;
        this.left = 0;
        this.bgcolor = '';    
    }
    update_position_circle_color(top, left, width_height, color) {
        this.width = width_height;
        this.height = width_height;
        this.top = top;
        this.left = left;
        this.bgcolor = color;
    }	
    draw_circles(canvas) {
        for (let i = 0; i < this.circle_count; i++) {

            const divPos = document.querySelector('#canvas').getBoundingClientRect();
            let circleSize = Math.random()*250;
            let rand_top_pos = Math.random()*divPos.height;
            let rand_left_pos = Math.random()*divPos.width;
            let top_pos = (rand_top_pos - divPos.top) - (circleSize/2);
            let left_pos = (rand_left_pos- divPos.left) - (circleSize/2);
            let rand_color = Math.floor(Math.random() * 3);
            const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
            
            this.update_position_circle_color(top_pos,left_pos,circleSize,color_list[rand_color]);

            let para = document.createElement('p');
            para.style.cssText = `
            position:${this.position}; 
            top:${this.top}px; 
            left:${this.left}px; 
            width:${this.width}px; 
            height:${this.height}px; 
            border-radius:50%; 
            background-color: ${this.bgcolor};
            z-index: -1;`;
            const rand_int = Math.random()*5000 + 3000;
            const circles =document.getElementById(canvas).appendChild(para);
            this.removeCircles(circles,rand_int);
        }
    }
    removeCircles(element, speed) {
        const ani_speed = Math.floor(Math.random() *10 +3)
        element.style.animation = `expand ${ani_speed}s`;
        setTimeout(() => {
            element.remove();
        }, speed);
    }
}






