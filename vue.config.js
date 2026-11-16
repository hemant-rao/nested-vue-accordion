const webpack = require('webpack');
module.exports = {
  // Keep the demo build away from the library's `dist/`. Running `npm run build`
  // must never replace the publishable package output with demo assets.
  outputDir: 'dist-demo',
  transpileDependencies: true,
  configureWebpack: {
    plugins: [
      new webpack.DefinePlugin({
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
      })
    ]
  }
};
