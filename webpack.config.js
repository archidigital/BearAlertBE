const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");

module.exports = [
    {
        target: "node",
        entry: "./dist/src/main.js", // make sure this matches the main root of your code
        output: {
            path: path.join(__dirname, "bundle"), // this can be any path and directory you want
            filename: "bundle.js"
        },
        optimization: {
            minimize: true // enabling this reduces file size and readability
        },
        mode: "production"
    },
    {
        target: "node",
        entry: "./dist/src/database/migration-runner.js",
        output: {
            path: path.join(__dirname, "bundle"),
            filename: "migration.js"
        },
        optimization: {
            minimize: true
        },
        mode: "production"
    },
    {
        target: "node",
        entry: "./dist/src/database/seeder-runner.js",
        output: {
            path: path.join(__dirname, "bundle"),
            filename: "seed.js"
        },
        optimization: {
            minimize: true,
            minimizer: [
                new TerserPlugin({
                    terserOptions: {
                        keep_classnames: true
                    }
                })
            ]
        },
        mode: "production"
    }
];
