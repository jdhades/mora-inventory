import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    //component: () => import('layouts/AuthenticatedLayout.vue'),
    children: [
      {
        path: '',
        // Login desactivado: la raíz entra directo al dashboard.
        redirect: '/dashboard',
      },
      {
        path: '/login',
        name: 'auth-login',
        component: () => import('auth/pages/IdentityPasswordLoginPage.vue'),
        meta: { authOnly: false },
      },
    ],
  },

  {
    path: '/dashboard',
    component: () => import('layouts/PrincipalLayout.vue'),
    children: [
      {
        path: '/',
        name: 'dashboard',
        component: () => import('pages/UserDashboard.vue'),
        meta: { authOnly: false },
      },
      {
        path: '/items',
        component: () => import('pages/ItemsSetting.vue'),
        meta: { authOnly: false },
      },
      {
        path: '/managerinventorytemplate',
        name: 'managerinventorytemplate',
        component: () => import('src/pages/ManagerInventoryTemplate.vue'),
        meta: { authOnly: false },
      },
      {
        path: '/handleinventorytemplate',
        name: 'handleinventorytemplate',
        component: () => import('src/pages/HandleInventoryTemplate.vue'),
        props: true,
        meta: { authOnly: false },
      },
      {
        path: '/managerinventory',
        name: 'managerinventory',
        component: () => import('src/pages/ManagerInventory.vue'),
        meta: { authOnly: false },
      },
      {
        path: '/userrole',
        name: 'userrole',
        component: () => import('src/pages/UserRole.vue'),
        meta: { authOnly: false },
      },
      {
        path: '/precioxcanal',
        name: 'precioxcanal',
        component: () => import('src/pages/ItemPivot.vue'),
        meta: { authOnly: false },
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
