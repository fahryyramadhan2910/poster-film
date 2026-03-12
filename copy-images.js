const fs = require('fs');
try {
    const srcDir = 'C:\\Users\\NITRO V15\\.gemini\\antigravity\\brain\\69aa5e02-a569-48af-b856-ef500facef17';
    const destDir = 'd:\\film\\images';

    const files = [
        { src: 'action_movie_poster_1773349653560.png', dest: 'action.png' },
        { src: 'scifi_movie_poster_1773349669432.png', dest: 'scifi.png' },
        { src: 'horror_movie_poster_1773349687236.png', dest: 'horror.png' },
        { src: 'romance_movie_poster_1773349701904.png', dest: 'romance.png' }
    ];

    if (!fs.existsSync(destDir)){
        fs.mkdirSync(destDir, { recursive: true });
    }

    files.forEach(f => {
        fs.copyFileSync(`${srcDir}\\${f.src}`, `${destDir}\\${f.dest}`);
        console.log(`Copied ${f.dest}: ${fs.statSync(`${destDir}\\${f.dest}`).size} bytes`);
    });
    console.log('Success');
} catch (e) {
    console.error('Error:', e);
}
