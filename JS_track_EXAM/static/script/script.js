document.addEventListener("DOMContentLoaded", (event) => {
    event.stopPropagation();
    //global variables
    let socket = io();
    let userName = prompt("What is your name? ", "Enter name");
    let myId;
    let myNamePlate;
    let userList = document.querySelector('.online_user');
    let canvasBoard = document.getElementById('canvas');
    let default_color = '#F2F3B3';
    
    //ES6 class Shape
	class Circle{
		constructor(width, height, top, left){
			this.position = 'absolute',
			this.width = width,
			this.height = height,
			this.top = top,
			this.left = left,
            this.border = 50; 
			this.bgcolor = default_color,
            this.mouseY = 0;
            this.mouseX = 0;			
		}
		change_color(new_color){
			this.bgcolor = new_color;
		}
        mouseMovement(event) {
            socket.emit('updateMousePos', {id: socket.id, y: event.clientY, x: event.clientX});
        }
	}

    //trigger socket connection to server
    socket.on('connect', ()=>{
        myId = socket.id;
    });

    //emit to server for my username
    socket.emit('newUser', userName);

    //add my name to list of online user
    myNamePlate = `<p class="online myTag">${userName} (you)</p>`;
    userList.innerHTML += myNamePlate; 

    //Adding new user to socket server
    socket.on('addNewUser', function (user) {
        console.log('Socket ID: ' + socket.id, 'set name : ' + user);
    });
    //Get current connected user(online)
    socket.on('onlineUser', function (data) { 					
        console.log(data); 
        online(data);
        return false;
    });
    //Mouse coordinates from other users
    socket.on('otherMousePos',(data) =>{
        const canvasPos = canvasBoard.getBoundingClientRect();
        let otherMouse = document.getElementsByClassName('myMouse');
        for (let i=0;i<otherMouse.length;i++) {
            let id = otherMouse[i].getAttribute('socket_ID');
            if (data.id == id) {
                otherMouse[i].style.top = (data.y - canvasPos.top)+'px';
                otherMouse[i].style.left = (data.x - canvasPos.left)+'px';
            }
        }
    });
    //Shapes from other user
    socket.on('otherAddShape',(data) =>{
        canvasBoard.innerHTML += data;
    });
    //SomeoneResets the button
    socket.on('resetAllCanvas', () => {
        canvasBoard.innerHTML = '';
    });

    //Online Users: adding my nameplate first and then add other online users
    function online(onlineUser) {
        userList.innerHTML = '';
        userList.innerHTML += myNamePlate; 
        for (let i=0;i<onlineUser.length;i++) {
            if (myId != onlineUser[i].id) {
                userList.innerHTML += onlineUser[i].elem;
                userList.innerHTML += onlineUser[i].elemMouse;
            }
        }
    }

    //sending mouse position every mouse movement 
	canvasBoard.addEventListener('mousemove', (event)=>{
        const canvasPos = canvasBoard.getBoundingClientRect();
        //emit my mouse position to other user
        socket.emit('updateMousePos', {id: socket.id, name: userName, y: (event.clientY), x: (event.clientX)});
    });

    //adding Circle to canvasBoard elem
	canvasBoard.addEventListener('click', function(event) {
		const canvasPos = canvasBoard.getBoundingClientRect();

        //getting mouse position: for circle positionings
		let circleSize = Math.random()*200;
		let top_pos = (event.clientY - canvasPos.top) - (circleSize/2);
		let left_pos = (event.clientX - canvasPos.left) - (circleSize/2);

        //Instantiate teh class Circle 
		const styling = new Circle(circleSize,circleSize,top_pos,left_pos);

		let para = document.createElement('p');
        //adding my name to the circle I created
        para.textContent = userName;
		para.style.cssText = `
			position:${styling.position}; 
			top:${styling.top}px; 
			left:${styling.left}px; 
			width:${styling.width}px; 
			height:${styling.height}px; 
			border-radius:${styling.border}%; 
			background-color: ${styling.bgcolor};
			`;
		let elem = canvasBoard.appendChild(para);

        //emit the shape created to update other user canvas board
        socket.emit('addShape', elem.outerHTML);
	});

	//set colorpicker btns and the color palletes
	const color_list = ['#F2F3B3','#CCE8CC','#7CB9FF','#EAA4FF'];
	let color_btn = document.querySelectorAll('.color');
	for (let i = 0; i < color_btn.length; i++) {
		color_btn[i].addEventListener('click',function () {
			default_color = color_list[i];
		});		
	}
    //Reset the canvas board
	document.querySelector('#reset').addEventListener('click', function() {
		canvasBoard.innerHTML = '';
        socket.emit('resetCanvas');
	});
});