export default {
    plugins: {
        "@tailwindcss/postcss": {},
        autoprefixer: {}, // Keeping autoprefixer is usually fine, but v4 handles a lot. Let's keep it safe or remove it? The error only mentioned adding @tailwindcss/postcss.
    },
}
