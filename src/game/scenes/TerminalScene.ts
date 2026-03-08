import { Scene} from 'phaser';

export default class TerminalScene extends Scene{
    constructor(){
        super('TerminalScene');
    }

    create(){
        // 1. Set the background to a deep CRT monitor black/gray
        this.cameras.main.setBackgroundColor('#0a0a0a');

        // 2. Define our global text styling
        const terminalStyle = {
            fontFamily: '"VT323", monospace',
            fontSize: '28px',
            color: '#00ff00',
            wordWrap: { width: 700 } // Keeps text from going off-screen
        };

        // Add the UI header
        this.add.text(20,20,'GHOSTWRITER OS v0.0.1',terminalStyle).setAlpha(0.7);
        this.add.text(20,50,'GHOSTWRITER OS v0.0.1',{...terminalStyle, color: '#00ffff'});

        const graphics = this.add.graphics();
        graphics.lineStyle(2, 0x00ff00, 0.5);
        graphics.beginPath();
        graphics.moveTo(20,90);
        graphics.lineTo(780, 90);
        graphics.strokePath();

        // The Incoming CipherText
        this.add.text(20,120,'INCOMING TRANSMISSION FROM: ECHO', terminalStyle);
        this.add.text(20,160, 'CIPHERTEXT:', {...terminalStyle, color: '#ff0000'});
        this.add.text(20,200, 'PWH DW GRFN 7', {...terminalStyle, fontSize: '40px', letterSpacing: 5})

    }
}