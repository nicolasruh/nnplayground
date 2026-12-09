'use strict';

module.exports = (_env, argv) => ({
    devtool: argv.mode === 'production' ? 'source-map' : 'inline-source-map',
    entry: './src/index.ts',
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                loader: 'ts-loader'
            }
        ]
    },
    resolve: {
        extensions: [ '.ts', '.tsx', '.js' ]
    }
});
