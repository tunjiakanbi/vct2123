const path = require('path');

module.exports = {
mode: 'development',
  entry: './src/app.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
  },
  module: {
    rules: [
      {
        test: /\.(scss)$/,
        use: [
          {
            // Adds CSS to the DOM by injecting a `<style>` tag
            loader: 'style-loader'
          },
          {
            // Interprets `@import` and `url()` like `import/require()` and will resolve them
            loader: 'css-loader'
          },
          {
            // Loader for webpack to process CSS with PostCSS
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: [require('autoprefixer')]
              }
            }
          },
          {
            // Compiles SASS/SCSS with Dart Sass (replaces the deprecated node-sass)
            loader: 'sass-loader',
            options: {
              sassOptions: {
                // Hide deprecation warnings coming from Bootstrap 4's own SCSS
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions']
              }
            }
          }
        ]
      }
    ]
  }
};