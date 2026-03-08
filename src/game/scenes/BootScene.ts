import { Scene } from "phaser";

export class BootScene extends Scene{
    constructor() {
        super('BootScene');
    }

    preload(){
        // Load any images or sounds here
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.add.text(width/2, height/2, 'INITIALIZING DECK....',{
            fontFamily: '"VT323",monospace',
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5,0.5);
    }

    create() {
        this.scene.start('TerminalScene');
    }
}
