// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  entry: './src/index.js',
  mode: isProd ? 'production' : 'development',
  output: {
    path: path.resolve(__dirname, 'dist'),
    // ✅ استخدم pattern بدل اسم ثابت:
    filename: isProd ? '[name].[contenthash].js' : '[name].js',
    // ✅ مهم جداً عشان بقية الـ chunks
    chunkFilename: isProd ? '[name].[contenthash].js' : '[name].js',
    clean: true
  },
  module: {
    rules: [
      { test: /\.m?js$/, exclude: /node_modules/, use: { loader: 'babel-loader' } },
      { test: /\.css$/, use: [isProd ? MiniCssExtractPlugin.loader : 'style-loader', 'css-loader'] },
      { test: /\.png$/, type: 'asset/resource', generator: { filename: 'assets/[name][contenthash][ext]' } }
    ]
  },
  plugins: [
    ...(isProd ? [new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' })] : []),
    new HtmlWebpackPlugin({
      template: './src/template.html',
      inject: 'body',
      minify: isProd ? { collapseWhitespace: true, removeComments: true } : false
    })
  ],
  devServer: {
    static: { directory: path.resolve(__dirname, 'dist') },
    port: 3000,
    open: true,
    hot: true
  },
  optimization: {
    splitChunks: { chunks: 'all' }
  }
};
