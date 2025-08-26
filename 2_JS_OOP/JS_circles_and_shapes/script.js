document.addEventListener("DOMContentLoaded", function () {
    //default loads
    let default_color = '#CCE8CC';
    let default_shape = 'Circle';
    let create_shape;
    document.querySelector('#circle').style.backgroundColor = default_color;

    //canvas click
    const main_canvas = document.querySelector('#canvas');
    main_canvas.addEventListener('click', function(event) {
        shapeChangeColor(default_color);
        create_shape.draw_shapes(event.clientY, event.clientX,default_color);
        
    });

    //set colorpicker btns and the color palletes
    const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
    const shape_list = ['Circle', 'Square', 'Star'];
    let color_btn = document.querySelectorAll('.color');
    let shape_btn = document.querySelectorAll('.shapes');
    for (let i = 0; i < color_btn.length; i++) {
        //btn color set
        color_btn[i].addEventListener('click',function () {
            default_color = color_list[i];
            shapeChangeColor(default_color);
        });
        //btn shape set
        shape_btn[i].addEventListener('click',function () {
            default_shape = shape_list[i];
            shapeChangeColor(default_color);
        });			
    }
    //reset
    document.querySelector('#reset').addEventListener('click', function() {
        // const canvas = document.querySelector('#canvas');
        // canvas.innerHTML = '';
        location.reload(); 
    });
    //Class, shape and color controller
    function shapeChangeColor(color) {
        shape_btn[0].style.backgroundColor = '';
        shape_btn[1].style.backgroundColor = '';
        shape_btn[2].style.color = '';
        if (default_shape == 'Circle') {
            create_shape = new Circle();
            create_shape.update_border_radius('50%');
            shape_btn[0].style.backgroundColor = color;
        }else if (default_shape == 'Square') {
            create_shape = new Square();
            create_shape.update_border_radius('0px');
            shape_btn[1].style.backgroundColor = color;
        }else {
            create_shape = new Star();
            shape_btn[2].style.color = color;
        }  
    }
    //Parent Class
    class Shapes {
        constructor(){
            this.position='absolute';
            this.width = 0;
            this.height = 0;
            this.top = 0;
            this.left = 0;
            this.bgcolor = '';
            this.borderRadius = '50%'    
        }
        update_position_shape_color(top, left, width_height, color) {
            this.width = width_height;
            this.height = width_height;
            this.top = top;
            this.left = left;
            this.bgcolor = color;
        }	
        draw_shapes(top_pos,left_pos,default_color) {
            const divPos = main_canvas.getBoundingClientRect();
            let shapeSize = Math.random()*250;
            let cursor_top_pos = (top_pos - divPos.top) - (shapeSize/2);
            let cursor_left_pos = (left_pos- divPos.left) - (shapeSize/2);
            this.update_position_shape_color(cursor_top_pos,cursor_left_pos,shapeSize, default_color);   
            let para = document.createElement('p');
            para.style.cssText = `
                                position:${this.position}; 
                                top:${this.top}px; 
                                left:${this.left}px; 
                                width:${this.width}px; 
                                height:${this.height}px; 
                                border-radius:${this.borderRadius}; 
                                background-color: ${this.bgcolor};
                                z-index: -1;`;
            const rand_int = Math.random()*6000 + 3000;
            const circles = main_canvas.appendChild(para);
            this.removeShape(circles,rand_int);         
        }
        removeShape(element, speed) {
            //const effects = ['expand','fadeOut','expand'];
            const ani_speed = Math.floor(Math.random() *2+3)
            element.style.animation = `expand ${ani_speed}s`;
            setTimeout(() => {
                element.remove();
            }, speed);
        }
    }
    //Extends
    class Circle extends Shapes {
        update_border_radius(radius){
            this.borderRadius = radius;
        }
    }
    class Square extends Shapes {
        update_border_radius(radius){
            this.borderRadius = radius;
        }
    }
    class Star extends Shapes {
        draw_shapes(top_pos,left_pos,default_color) {
            const divPos = main_canvas.getBoundingClientRect();
            let shapeSize = Math.random()*250;
            let cursor_top_pos = (top_pos - divPos.top) - (shapeSize/2);
            let cursor_left_pos = (left_pos- divPos.left) - (shapeSize/2);
            this.update_position_shape_color(cursor_top_pos,cursor_left_pos,shapeSize, default_color);   
            let para = document.createElement('p');
            para.innerHTML = '&#9733;';
            para.style.cssText = `
                                position:${this.position}; 
                                top:${this.top}px; 
                                left:${this.left}px; 
                                width:${this.width}px; 
                                height:${this.height}px;
                                font-size:${shapeSize}px;
                                color: ${this.bgcolor};
                                z-index: -1;`;
            const rand_int = Math.random()*6000 + 3000;
            const circles = main_canvas.appendChild(para);
            this.removeShape(circles,rand_int);         
        }
    }
});



