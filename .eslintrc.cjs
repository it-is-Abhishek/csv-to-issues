module.exports = {
  env: {
    node: true,
    es2021: true,
    jest: true,
  },
  plugins: ["jest"],
  extends: ["eslint:recommended", "plugin:jest/recommended", "plugin:prettier/recommended"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {},
};
