document.addEventListener('DOMContentLoaded', function () {
    class Note{
        constructor(name, pitch){
            this.name_list = ["do", "re", "mi", "fa", "sol", "la", "ti"];
            this.name = name;
            this.pitch = pitch;
        }
        show(){
            console.log(`Note name is: ${this.name}. With the pitch of ${this.pitch}.`);
        }
    }

    class Instrument{
        constructor(){
            this.record =[];
        }
        addNote(note, pitch){
            let new_note = new Note(note,pitch);
            new_note.show();
            this.record.push(new_note);
            return this;
        }
        removeLastNote(){
            this.record.pop();
            console.log(`Last recorded note successfully deleted.`);
            return this;
        }
        changeNote(index, note, pitch){
            this.record[index].name = note;
            this.record[index].pitch = pitch;
            return this;
        }
        shuffleRecord(){
            for (let i = 0; i < this.record.length; i++) {
                const temp = this.record[i];
                const shuffle = Math.floor(Math.random()*(i+1));
                this.record[i] = this.record[shuffle];
                this.record[shuffle] = temp;
            }
            return this;
        }
        autoCompose(num){
            this.record = [];
            const recorded_notes = [];
            const name_list = ["do", "re", "mi", "fa", "sol", "la", "ti"];
            for (let i = 0; i < num; i++) {
                let random_notes = Math.floor(Math.random()*(name_list.length));
                let random_pitch = Math.ceil(Math.random()*(7));
                let new_note = new Note(name_list[random_notes],random_pitch);
                new_note.show();
                recorded_notes.push(new_note.name);
                this.record.push(new_note);
            }
            return recorded_notes;
        }
        showLogs(){
            if (this.record.length < 1) {
                console.log(`No note recorded. Record some.`);
            }else{
                for (let i = 0; i < this.record.length; i++) {
                console.log(this.record[i]);
                }
            }
            return this;
        }
        
    }
    class Piano extends Instrument{
        constructor(){
        //constructor(brand, model, color){
            super();
            this.brand = 'Yamaha';
            this.model = '9 CFX';
            this.color = 'Black';
        }
    }
    class Xylophone extends Instrument{
        constructor(){
        //constructor(brand, model, color){
            super();
            this.brand = 'Kawaii Wooden Xylophone';
            this.model = 'Vintage 19 Bar Xylophone';
            this.color = 'Silver';
        }
    }


    //when clicking piano and xyo keys.. records keys and generate pitch 1~7
    const keys = document.getElementsByClassName('key');
    const notes = document.getElementsByClassName('notes');
    const xylo_keys = document.getElementsByClassName('xylo_key');
    const xylo_notes = document.getElementsByClassName('xylo_notes');
    for (let i = 0; i < keys.length; i++) {
        keys[i].addEventListener('click',function () {
            //new instance of piano
            let piano  = new Piano();
            const key = keys[i].getAttribute('id');
            const pitch = Math.ceil(Math.random()*(7));
            piano.addNote(key, pitch).showLogs();

            notes[i].currentTime = 0;
            notes[i].play();            
        });
        xylo_keys[i].addEventListener('click',function () {
            //new istance of xylo
            let xylo  = new Xylophone();
            const key = keys[i].getAttribute('id');
            const pitch = Math.ceil(Math.random()*(7));
            xylo.addNote(key, pitch).showLogs();

            xylo_notes[i].currentTime = 0;
            xylo_notes[i].play();

        });
    }

    const piano_auto = document.getElementById('piano_autoCompose');
    piano_auto.addEventListener('click', function () {
        const pinao_auto_num = document.getElementById('piano_num').value;
        if (pinao_auto_num) {
            console.log(pinao_auto_num);
            //new instance of piano
            let piano  = new Piano();
            let rec = piano.autoCompose(pinao_auto_num);
            piano.showLogs();
           //playCompose(rec,'piano');
        }else{
            alert('Empty number of keys! Please specify');
        }
    });

    const xylo_auto = document.getElementById('xylo_autoCompose');
    xylo_auto.addEventListener('click', function () {
        const xylo_auto_num = document.getElementById('xylo_num').value;
        if (xylo_auto_num) {
            console.log(xylo_auto_num);
            //new instance of piano
            let xylo  = new Xylophone();
            let rec = xylo.autoCompose(xylo_auto_num);
            xylo.showLogs();
            //playCompose(rec,'xylo');
        }else{
            alert('Empty number of keys! Please specify');
        }
    });


    // function playCompose(rec, instru) {
    //     let playlist = rec.length;
    //     let playing_no = 0;
    //     if (confirm("Do you want to play the recordings?")) {
    //         if (instru =='piano') {
    //            // while (playing_no < playlist) {
    //             for (let index = 0; index < playlist; index++) {
    //                 let src = rec[index];
    //                 // let piano_notes = document.querySelector('.'+src);
    //                 // console.log(piano_notes);
    //                 // piano_notes.play(); 
    //                 // piano_notes.addEventListener('ended',function(){
    //                 //     playing_no++;
    //                 //   });
    //                 const audioElement = new Audio(`/musical_instrument/audio/notes/${src}.mp3`);
    //                 audioElement.addEventListener('ended',function(){
    //                     audioElement.play();
                        
    //                 }); 
    //             }                   
    //         }    
    //     }
    // }


});