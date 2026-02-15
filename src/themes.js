export const themes = {
    valentine: {
        id: 'valentine',
        colors: {
            primary: 'rose', // Tailwind color name
            background: '#000000',
            openBackground: '#1a0505',
        },
        text: {
            intro: "I made something for you...",
            giftInstruction: "Tap to open your surprise",
            heading: "Happy Valentine's to you My Love ❤️",
            message: "\"Every moment with you is a gift I cherish. You make my world brighter, my heart lighter, and my life infinitely more beautiful. Here’s to us and our beautiful journey Anjolaoluwa mi\"",
            footer: "This is just the beginning of our beautiful story..."
        },
        assets: {
            audio: "/John Denver - Annie's Song (Official Audio).mp3"
        },
        effect: "hearts"
    },
    birthday: {
        id: 'birthday',
        colors: {
            primary: 'purple', // Tailwind color name
            background: '#050210',
            openBackground: '#100520',
        },
        text: {
            intro: "It's your special day...",
            giftInstruction: "Tap to unwrap your gift 🎂",
            heading: "Happy Birthday to the most beautiful girl in the world! 🎉",
            message: "\"Wishing you a day filled with laughter, love, and all your favorite things. May this year bring you endless joy and amazing adventures and amazing sidequests\"",
            footer: "Let the celebration begin! 🥂"
        },
        assets: {
            audio: "/Happy Birthday.mp3"
        },
        effect: "balloons"
    }
};

export const getTheme = () => {
    const params = new URLSearchParams(window.location.search);
    const themeId = params.get('theme');
    return themes[themeId] || themes.valentine;
};
