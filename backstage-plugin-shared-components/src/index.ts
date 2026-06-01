import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

export const sharedComponentsPlugin = createPlugin({
  id: 'shared-components',
  routes: {
    root: createRoutableExtension({
      name: 'SharedComponentsPage',
      component: () =>
        import('./pages/ComponentCatalog').then(m => ({
          default: m.ComponentCatalogPage,
        })),
      mountPoint: '/shared-components',
    }),
  },
});

export default sharedComponentsPlugin;
