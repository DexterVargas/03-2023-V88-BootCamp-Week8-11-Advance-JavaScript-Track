window.addEventListener('DOMContentLoaded', (event) => {
	event.stopPropagation();
	let default_color = '#CCE8CC';
	//ES6
	// class Stylus{
	// 	constructor(width, height, top, left){
	// 		this.position = 'absolute',
	// 		this.width = width,
	// 		this.height = height,
	// 		this.top = top,
	// 		this.left = left,
	// 		this.bgcolor = default_color,
	// 		this.animation = 'fadeOut 5s'			
	// 	}
	// 	change_color(new_color){
	// 		this.bgcolor = new_color;
	// 	}
	// }

	//ES5
	function Stylus(width, height, top, left){
		this.position = 'absolute';
		this.width = width;
		this.height = height;
		this.top = top;
		this.left = left;
		this.bgcolor = default_color;	
		this.animation = 'fadeOut 5s';		
		this.change_color=function(new_color){
			this.bgcolor = new_color;
		}
	}
	document.querySelector('#canvas').addEventListener('click', function(event) {
		const divPos = document.querySelector('#canvas').getBoundingClientRect();
		let circleSize = Math.random()*200;
		let top_pos = (event.clientY - divPos.top) - (circleSize/2);
		let left_pos = (event.clientX - divPos.left) - (circleSize/2);
		const styling = new Stylus(circleSize,circleSize,top_pos,left_pos);
		let para = document.createElement('p');
		para.style.cssText = `
			position:${styling.position}; 
			top:${styling.top}px; 
			left:${styling.left}px; 
			width:${styling.width}px; 
			height:${styling.height}px; 
			border-radius:50%; 
			background-color: ${styling.bgcolor};
			z-index: -1;`;
		const circles =document.querySelector('#canvas').appendChild(para);
		removeChild(circles,4900);
	});
	//remove p after animate
	function removeChild(element, speed) {
		element.style.animation = 'fadeOut 5s';
		setTimeout(() => {
			element.remove();
		}, speed);
	}
	//set colorpicker btns and the color palletes
	const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
	let color_btn = document.querySelectorAll('.color');
	for (let i = 0; i < color_btn.length; i++) {
		color_btn[i].addEventListener('click',function () {
			default_color = color_list[i];
		});		
	}
	document.querySelector('#reset').addEventListener('click', function() {
		const canvas = document.querySelector('#canvas');
		canvas.innerHTML = '';
	});
});
