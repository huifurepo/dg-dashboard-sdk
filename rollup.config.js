const resolve = require("@rollup/plugin-node-resolve");
const commonjs = require("@rollup/plugin-commonjs");
const babel = require("@rollup/plugin-babel");
const vue = require("rollup-plugin-vue");
const postcss = require("rollup-plugin-postcss");
const url = require("@rollup/plugin-url");
const terser = require("@rollup/plugin-terser");
const copy = require("rollup-plugin-copy");
const alias = require("@rollup/plugin-alias");
const path = require("path");

const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  input: "src/index.js",
  output: [
    {
      file: "dist/dg-element.umd.js",
      format: "umd",
      name: "DGElement",
      globals: {
        vue: "Vue",
        "element-ui": "ELEMENT",
        axios: "axios",
        dayjs: "dayjs",
      },
    },
    {
      file: "dist/dg-element.esm.js",
      format: "es",
      exports: "named",
      globals: {
        vue: "Vue",
        "element-ui": "ELEMENT",
        axios: "axios",
        dayjs: "dayjs",
      },
    },
    {
      file: "dist/dg-element.min.js",
      format: "umd",
      name: "DGElement",
      globals: {
        vue: "Vue",
        "element-ui": "ELEMENT",
        axios: "axios",
        dayjs: "dayjs",
      },
      plugins: [
        // 压缩设置
        terser({
          compress: {
            drop_console: true,
            drop_debugger: true,
            pure_funcs: [
              "console.debug",
              "console.log",
              "console.info",
              "console.warn",
              "console.error",
            ],
            // 压缩过程执行2次，提高压缩效果
            passes: 2,
          },
          // 启用变量名混淆，将变量名替换为更短的名称
          mangle: true,
          // 生产环境移除所有注释
          format: { comments: !isProduction },
        }),
      ],
    },
  ],
  external: ["vue", "element-ui", "axios", "dayjs"],
  plugins: [
    alias({
      entries: [{ find: "@", replacement: path.resolve(__dirname, "src") }],
    }),
    resolve({
      extensions: [".js", ".vue", ".json"],
      browser: true,
      preferBuiltins: false,
    }),
    commonjs(),
    vue(),
    babel({
      exclude: "node_modules/**",
      babelHelpers: "bundled",
    }),
    postcss({
      extract: "dg-element.css",
      minimize: isProduction,
      extensions: [".css", ".scss"],
      use: ["sass"],
      plugins: [require("autoprefixer"), require("cssnano")],
    }),
    url({
      limit: 50 * 1024, // 40kb
      include: [
        "**/*.svg",
        "**/*.png",
        "**/*.jpg",
        "**/*.gif",
        "**/*.woff",
        "**/*.woff2",
        "**/*.ttf",
        "**/*.eot",
      ],
    }),
    copy({
      targets: [
        // { src: 'src/assets/images', dest: 'dist' },
        { src: "src/assets/fonts", dest: "dist" },
        {
          src: "node_modules/element-ui/lib/theme-chalk/fonts",
          dest: "dist",
        },
      ],
    }),
  ],
};
