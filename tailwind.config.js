module.exports = {
  content: [
    "./public/index.html",
    "./public/app.js",
    "./public/data/*.js",
  ],
  safelist: [
    {
      pattern: /(bg|text|border|hover:bg|hover:text)-(emerald|amber|sky|rose|violet|stone)-(50|100|200|300|400|500|600|700|800|900)/,
    },
    {
      pattern: /(bg|text|border)-(emerald|amber|sky|rose|violet|stone)-(50|100|200|300|400|500|600|700|800|900)\/(20|30|40|60|80)/,
    },
  ],
  theme: { extend: {} },
  plugins: [],
};
