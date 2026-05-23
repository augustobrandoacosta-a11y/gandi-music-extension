(function (Scratch) {
    'use strict';

    class Music_Extension {
        constructor() {
            this.audio = new Audio();
        }

        getInfo() {
            return {
                id: 'musicmod',
                name: 'Music Mod',
                color1: '#e91e63', // Stylish music pink
                blocks: [
                    {
                        opcode: 'playFromUrl',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'play music from URL [URL]',
                        arguments: {
                            URL: { type: Scratch.BlockType.STRING, defaultValue: 'https://example.com/song.mp3' }
                        }
                    },
                    {
                        opcode: 'stopMusic',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'stop all music'
                    }
                ]
            };
        }

        playFromUrl(args) {
            this.audio.src = args.URL;
            this.audio.play().catch(e => console.error("Music load error:", e));
        }

        stopMusic() {
            this.audio.pause();
            this.audio.currentTime = 0;
        }
    }

    Scratch.extensions.register(new Music_Extension());
})(Scratch);
