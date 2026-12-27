import type { LoadContext, Plugin, PluginOptions } from '@docusaurus/types';
import type { LoaderOptions as SassLoaderOptions } from 'sass-loader';

type SassPluginOptions = PluginOptions & SassLoaderOptions;

export default function sassPlugin(
  _context: LoadContext,
  { id: _id, ...options }: SassPluginOptions = {},
): Plugin {
  return {
    name: 'docusaurus-sass',
    configureWebpack(_config, isServer, { getStyleLoaders }) {
      const isProd = process.env.NODE_ENV === 'production';
      const sassLoaderOptions: SassLoaderOptions = {
        sourceMap: !isProd,
        ...options,
      };

      return {
        module: {
          rules: [
            {
              test: /\.s[ca]ss$/i,
              oneOf: [
                {
                  test: /\.module\.s[ca]ss$/i,
                  use: [
                    ...getStyleLoaders(isServer, {
                      modules: {
                        localIdentName: '[local]_[contenthash:base64:4]',
                        exportOnlyLocals: isServer,
                      },
                      importLoaders: 2,
                      sourceMap: !isProd,
                    }),
                    {
                      loader: require.resolve('sass-loader'),
                      options: sassLoaderOptions,
                    },
                  ],
                },
                {
                  use: [
                    ...getStyleLoaders(isServer, {
                      importLoaders: 2,
                      sourceMap: !isProd,
                    }),
                    {
                      loader: require.resolve('sass-loader'),
                      options: sassLoaderOptions,
                    },
                  ],
                },
              ],
            },
          ],
        },
      };
    },
  };
}
