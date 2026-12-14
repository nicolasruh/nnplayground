'use strict';

module.exports = (_env, argv) => ({
    devtool: argv.mode === 'production' ? 'source-map' : 'inline-source-map',
    entry: {
        main: './src/index.ts',
        'sigmoid-worksheet': './src/features/worksheetSigmoid.ts'
    },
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
