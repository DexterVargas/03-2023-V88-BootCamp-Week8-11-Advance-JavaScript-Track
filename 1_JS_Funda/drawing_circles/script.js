window.addEventListener('DOMContentLoaded', (event) => {
	event.stopPropagation();
	let styles = {
		position:'absolute',
		bgcolor:'#CCE8CC',
		width: '',
		height: '',
		top:'',
		left:'',
		animation: 'fadeOut 5s'
		
	};
	document.getElementById('canvas').addEventListener('click', function(event) {
		const divPos = document.querySelector('#canvas').getBoundingClientRect();
		let circleSize = Math.random()*200;
		styles.width = circleSize;
		styles.height = circleSize;
		styles.top=(event.clientY - divPos.top) - (circleSize/2);
		styles.left=(event.clientX - divPos.left) - (circleSize/2);
		let para = document.createElement('p');
		para.style.cssText = `
			position:${styles.position}; 
			top:${styles.top}px; 
			left:${styles.left}px; 
			width:${styles.width}px; 
			height:${styles.height}px; 
			border-radius:50%; 
			background-color: ${styles.bgcolor};
			z-index: -1;`;
		const circles = document.getElementById('canvas').appendChild(para);
		removeChild(circles,4900);
	});
	function removeChild(element, speed) {
		element.style.animation = styles.animation;
		setTimeout(() => {
			element.remove();
		}, speed);
	}
	const color_list = ['#CCE8CC','#7CB9FF','#FFD9A4'];
	let color_btn = document.getElementsByClassName('color');
	for (let i = 0; i < color_btn.length; i++) {
		color_btn[i].addEventListener('click',function () {
			styles.bgcolor = color_list[i];
		});		
	}
	document.getElementById('reset').addEventListener('click', function() {
		canvas.innerHTML = ''; //not recommended. if its a bigger project it may cause memory issues
	});
});
