// Import the default export from the built-in Node.js 
// module "node:path" and call it path.
import path from "node:path";

// Generate an HTML file using src/template.html as a template.
import HtmlWebpackPlugin from "html-webpack-plugin";

// Import the function named fileURLToPath from the built-in 
// Node.js module "node:url".
import { fileURLToPath } from "node:url";

// Convert the current module's URL to a normal file path, and 
// store it in a constant called __filename
const __filename = fileURLToPath(import.meta.url);

// Take the file path stored in __filename and return the
// directory that contains that file.
const __dirname = path.dirname(__filename);


export default {
    entry: "./src/index.js",
    output: {
        filename: "main.js",
        // Create an absolute path to the dist directory inside __dirname.
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|svg|jpg|jpeg)$/i,
                type: 'asset/resource',
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/template.html"
        }),
    ],
};