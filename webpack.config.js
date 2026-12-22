import path from 'node:path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import ESLintPlugin from 'eslint-webpack-plugin';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

export default (env, argv) => {
  const mode = argv?.mode ?? process.env.NODE_ENV ?? 'development';
  const isProd = mode === 'production';
  const isAnalyze = process.env.ANALYZE === 'true' || Boolean(env?.analyze);

  const styleLoaders = (preprocessorLoader) => [
    isProd ? MiniCssExtractPlugin.loader : 'style-loader',
    'css-loader',
    ...(preprocessorLoader ? [preprocessorLoader] : []),
  ];

  return {
    mode,
    entry: './src/index.js',
    output: {
      path: path.resolve(import.meta.dirname, 'dist'),
      filename: isProd ? '[name].[contenthash].js' : '[name].js',
      assetModuleFilename: 'assets/[name].[contenthash][ext]',
      clean: true,
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
    },
    devtool: isProd ? 'source-map' : 'eval-cheap-module-source-map',
    devServer: {
      static: {
        directory: path.resolve(import.meta.dirname, 'dist'),
      },
      port: 3000,
      hot: true,
      historyApiFallback: true,
    },
    module: {
      rules: [
        { test: /\.css$/i, use: styleLoaders() },
        { test: /\.less$/i, use: styleLoaders('less-loader') },
        { test: /\.s[ac]ss$/i, use: styleLoaders('sass-loader') },
        {
          test: /\.[jt]sx?$/i,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                cacheDirectory: true,
                presets: [
                  ['@babel/preset-env', { targets: 'defaults' }],
                  '@babel/preset-typescript',
                ],
              },
            },
            {
              loader: 'ts-loader',
              options: { transpileOnly: true },
            },
          ],
        },
        { test: /\.(png|jpe?g|gif|svg|webp)$/i, type: 'asset' },
        { test: /\.(woff2?|ttf|otf|eot)$/i, type: 'asset/resource' },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({ template: './src/index.html' }),
      ...(isProd
        ? [new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' })]
        : []),
      new ESLintPlugin({
        extensions: ['js', 'jsx', 'ts', 'tsx'],
        emitWarning: true,
      }),
      ...(isAnalyze
        ? [
            new BundleAnalyzerPlugin({
              analyzerMode: 'static',
              reportFilename: 'stats.html',
              openAnalyzer: true,
            }),
          ]
        : []),
    ],
    optimization: {
      splitChunks: { chunks: 'all' },
    },
  };
};
