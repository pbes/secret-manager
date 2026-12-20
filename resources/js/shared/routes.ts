/** Every URL the frontend links, posts or fetches to; mirrors the routes in `src/domains/<domain>/routes.rs`. */
type Id = string | number;

const groupPath = (id: Id) => `/groups/${id}`;
const secretPath = (id: Id) => `/secrets/${id}`;
const versionPath = (secretId: Id, versionId: Id) => `${secretPath(secretId)}/versions/${versionId}`;
const userPath = (id: Id) => `/admin/users/${id}`;
const membersPath = (groupId: Id) => `/admin/groups/${groupId}/members`;
const assignmentsPath = (userId: Id) => `${userPath(userId)}/memberships`;
const mfaDevicesPath = '/profile/mfa-devices';
const businessLogPath = '/admin/business-log';

export const routes = {
    home: '/',
    login: '/login',
    logout: '/logout',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    twoFactorChallenge: '/two-factor-challenge',
    invitation: (token: string) => `/invitations/${token}`,
    impersonation: '/impersonation',
    search: (term: string) => `/search?q=${encodeURIComponent(term)}`,
    profile: '/profile',
    profilePassword: '/profile/password',
    profileLanguage: '/profile/language',
    recoveryCodes: '/profile/recovery-codes',
    mfaDevices: mfaDevicesPath,
    mfaDeviceCreate: `${mfaDevicesPath}/create`,
    mfaDevice: (id: Id) => `${mfaDevicesPath}/${id}`,
    groups: '/groups',
    group: groupPath,
    groupEdit: (id: Id) => `${groupPath(id)}/edit`,
    groupParent: (id: Id) => `${groupPath(id)}/parent`,
    groupSecrets: (id: Id) => `${groupPath(id)}/secrets`,
    secret: secretPath,
    secretEdit: (id: Id) => `${secretPath(id)}/edit`,
    secretGroup: (id: Id) => `${secretPath(id)}/group`,
    secretReveals: (id: Id) => `${secretPath(id)}/reveals`,
    secretCopies: (id: Id) => `${secretPath(id)}/copies`,
    versionReveals: (secretId: Id, versionId: Id) => `${versionPath(secretId, versionId)}/reveals`,
    versionRestorations: (secretId: Id, versionId: Id) => `${versionPath(secretId, versionId)}/restorations`,
    permalink: (key: string) => `/s/${key}`,
    users: '/admin/users',
    user: userPath,
    userInvitation: (id: Id) => `${userPath(id)}/invitation`,
    userMfaReset: (id: Id) => `${userPath(id)}/mfa-reset`,
    userImpersonation: (id: Id) => `${userPath(id)}/impersonation`,
    userDeactivation: (id: Id) => `${userPath(id)}/deactivation`,
    userRoles: (id: Id) => `/users/${id}/memberships`,
    userRoleAssignments: assignmentsPath,
    userRoleAssignment: (userId: Id, membershipId: Id) => `${assignmentsPath(userId)}/${membershipId}`,
    groupMembers: membersPath,
    groupMember: (groupId: Id, membershipId: Id) => `${membersPath(groupId)}/${membershipId}`,
    trash: '/admin/trash',
    trashRestoration: (kind: 'groups' | 'secrets', id: Id) => `/admin/trash/${kind}/${id}/restoration`,
    businessLog: businessLogPath,
    businessLogVerification: `${businessLogPath}/verification`,
    businessLogExport: (query: string) => `${businessLogPath}/export${query}`,
} as const;
