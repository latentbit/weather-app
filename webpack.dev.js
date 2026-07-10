import { merge } from "webpack-merge";
import common from "./webpack.common.js";

export default merge(common, {
  mode: "development",
  devtool: "eval-source-map",
  devServer: {
    // Reload the browser whenever src/template.html changes.
    watchFiles: ["./src/template.html"],
  }
})