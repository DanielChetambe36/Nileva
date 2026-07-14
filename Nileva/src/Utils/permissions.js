import {
    USER_ROLES,
    PERMISSIONS
} from "./constants";

/*
|--------------------------------------------------------------------------
| Role Permission Matrix
|--------------------------------------------------------------------------
*/

const ROLE_PERMISSIONS = {

    [USER_ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),

    [USER_ROLES.ADMIN]: [

        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.CREATE_PRODUCTS,
        PERMISSIONS.EDIT_PRODUCTS,
        PERMISSIONS.DELETE_PRODUCTS,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.MANAGE_ORDERS,
        PERMISSIONS.MANAGE_PAYMENTS,
        PERMISSIONS.MANAGE_INVENTORY,
        PERMISSIONS.VIEW_REPORTS

    ],

    [USER_ROLES.PRODUCER]: [

        PERMISSIONS.CREATE_PRODUCTS,
        PERMISSIONS.EDIT_PRODUCTS,
        PERMISSIONS.VIEW_PRODUCTS

    ],

    [USER_ROLES.SUPPLIER]: [

        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.MANAGE_INVENTORY

    ],

    [USER_ROLES.DISTRIBUTOR]: [

        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.MANAGE_ORDERS

    ],

    [USER_ROLES.WHOLESALER]: [

        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.MANAGE_ORDERS

    ],

    [USER_ROLES.RETAILER]: [

        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.MANAGE_ORDERS,
        PERMISSIONS.MANAGE_INVENTORY

    ],

    [USER_ROLES.CUSTOMER]: [

        PERMISSIONS.VIEW_PRODUCTS

    ],

    [USER_ROLES.COURIER]: [

        PERMISSIONS.MANAGE_ORDERS

    ]

};

/*
|--------------------------------------------------------------------------
| Permission Checks
|--------------------------------------------------------------------------
*/

export const hasPermission = (

    user,

    permission

) => {

    if (!user?.role) {

        return false;

    }

    return (

        ROLE_PERMISSIONS[user.role] || []

    ).includes(permission);

};

/*
|--------------------------------------------------------------------------
| Multiple Permissions
|--------------------------------------------------------------------------
*/

export const hasAnyPermission = (

    user,

    permissions = []

) =>

    permissions.some(permission =>

        hasPermission(

            user,

            permission

        )

    );

export const hasAllPermissions = (

    user,

    permissions = []

) =>

    permissions.every(permission =>

        hasPermission(

            user,

            permission

        )

    );

/*
|--------------------------------------------------------------------------
| Role Checks
|--------------------------------------------------------------------------
*/

export const hasRole = (

    user,

    role

) =>

    user?.role === role;

export const hasAnyRole = (

    user,

    roles = []

) =>

    roles.includes(user?.role);

/*
|--------------------------------------------------------------------------
| Dashboard Access
|--------------------------------------------------------------------------
*/

export const canAccessAdminDashboard = (user) =>

    hasAnyRole(user, [

        USER_ROLES.ADMIN,

        USER_ROLES.SUPER_ADMIN

    ]);

export const canAccessRetailerDashboard = (user) =>

    hasRole(

        user,

        USER_ROLES.RETAILER

    );

export const canAccessProducerDashboard = (user) =>

    hasRole(

        user,

        USER_ROLES.PRODUCER

    );

export const canAccessCourierDashboard = (user) =>

    hasRole(

        user,

        USER_ROLES.COURIER

    );

/*
|--------------------------------------------------------------------------
| Product Actions
|--------------------------------------------------------------------------
*/

export const canCreateProduct = (user) =>

    hasPermission(

        user,

        PERMISSIONS.CREATE_PRODUCTS

    );

export const canEditProduct = (user) =>

    hasPermission(

        user,

        PERMISSIONS.EDIT_PRODUCTS

    );

export const canDeleteProduct = (user) =>

    hasPermission(

        user,

        PERMISSIONS.DELETE_PRODUCTS

    );

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

export const canViewReports = (user) =>

    hasPermission(

        user,

        PERMISSIONS.VIEW_REPORTS

    );

/*
|--------------------------------------------------------------------------
| Users
|--------------------------------------------------------------------------
*/

export const canManageUsers = (user) =>

    hasPermission(

        user,

        PERMISSIONS.MANAGE_USERS

    );