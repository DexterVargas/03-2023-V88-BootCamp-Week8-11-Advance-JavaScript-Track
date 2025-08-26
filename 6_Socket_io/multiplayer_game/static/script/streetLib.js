class Player{								
    constructor(id, top , left){
        this.id = id;
        this.top = top;
        this.left = left;
        this.health = 100;
        this.character = '';
        this.action = 'stance';
    }
    get(){
        this.character.classList.remove('walk', 'jump', 'duck', 'punch','front_kick', 'round_kick', 'stance' );
        this.character.classList.add(this.action);
        this.character.style.top = this.top + 'px';
        this.character.style.left = this.left + 'px';
        return this;
    }
    async jump(){
        this.action = 'jump';
        this.character.classList.add('jump');					
        await new Promise(resolve => setTimeout(resolve, 1000));
        this.character.classList.remove('jump');
    }

    duck(){
        this.action = 'duck';
        this.character.classList.add('duck');
    }

    async punch(){
        this.action = 'punch';
        this.character.classList.add('punch');
        await new Promise(resolve => setTimeout(resolve, 150));
        this.character.classList.remove('punch');
    }

    async front_kick(){
        this.action = 'front-kick';
        this.character.classList.add('front-kick');
        await new Promise(resolve => setTimeout(resolve, 500));
        this.character.classList.remove('front-kick');
    }

    async round_kick(){
        this.action = 'round-kick';
        this.character.classList.add('round-kick');
        await new Promise(resolve => setTimeout(resolve, 500));
        this.character.classList.remove('round-kick');
    }
    
    walkLeft(){
        this.action = 'walk';
        this.character.classList.add('walk');
    }

    walkRight(){
        this.action = 'walk';
        this.character.classList.add('walk');
    }

    controllers(){
        console.log('controllers');
        const keysDowns = {
            up: false,
            down: false,
            left: false,
            right: false,
            a: false,
            s: false,
            d: false
        };
        let y = this.top;
        let x = this.left;
        document.addEventListener("keydown", function(e) {
            console.log(e);
            if (e.key == 'ArrowLeft' && x > 0) {
                keysDowns['left'] = true;
            } else if(e.key === 'ArrowRight' && x < 800-40) {
                keysDowns['right'] = true;
            } else if(e.key === 'ArrowDown' && y == 185) {
                keysDowns['down'] = true;
            } else if(e.key === 'ArrowUp' && y == 185) {
                keysDowns['up'] = true;
            } else if(e.key === 'a') {
                keysDowns['a'] = true;
            } else if(e.key === 's') {
                keysDowns['s'] = true;
            } else if(e.key === 'd') {
                keysDowns['d'] = true;
            }
            console.log(x , y);
        });
        document.addEventListener("keyup", function(e) {
            console.log(e);
            if (e.key == 'ArrowLeft') {
                keysDowns['left'] = false;
            } else if(e.key === 'ArrowRight') {
                keysDowns['right'] = false;
            } else if(e.key === 'ArrowDown') {
                keysDowns['down'] = false;
            } else if(e.key === 'ArrowUp') {
                keysDowns['up'] = false;
            } else if(e.key === 'a') {
                keysDowns['a'] = false;
            } else if(e.key === 's') {
                keysDowns['s'] = false;
            } else if(e.key === 'd') {
                keysDowns['d'] = false;
            }
            console.log(x , y);
        });

        setInterval(() => {
            this.character.classList.remove('duck', 'walk');
            if (keysDowns['left']) {
                this.walkLeft();
                this.left = this.left - 10;
            } else if (keysDowns['right']) {
                this.walkRight();
                this.left = this.left + 10;
            } else if (keysDowns['down']) {
                this.duck();
            } else if (keysDowns['up']) {
                this.jump();
            } else if (keysDowns['a']) {
                this.punch();
            } else if (keysDowns['s']) {
                this.front_kick();
            } else if (keysDowns['d']) {
                this.round_kick();
            } 
            y = this.top;
            x = this.left;
            this.character.style.top = this.top + 'px';
            this.character.style.left = this.left + 'px';
        }, 1000/20);
    }

}