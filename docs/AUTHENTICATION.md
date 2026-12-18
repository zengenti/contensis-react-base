# Authentication and gated routes

Users and groups live in Contensis. They can be created there, or come from a corporate identity provider through Contensis single sign-on (AD FS or Azure AD). A site marks routes with `requireLogin`, and CRB checks the signed-in user's groups before it renders the page.

- **Rule**: a route lists the groups that may see it, and a user needs to belong to at least one of them. `true` instead of a list lets in any signed-in user.
- **Site code**: a config file holding the group IDs, a login page, an access denied page, and `requireLogin` on the routes to gate.

This guide covers the classic Contensis login and `WSFED_LOGIN`. A site on [IDP login](IDP_LOGIN.md) (`USE_IDP`) gates routes the same way, but signs users in with a button instead of a form and renders pages before the session is known; read that guide for the differences.

## 1. How it works

CRB handles the redirects itself. The site only provides the two pages they land on.

| User                      | Result                                               |
| ------------------------- | ---------------------------------------------------- |
| Signed out                | Sent to `/account/login?redirect_uri=<path>`         |
| Signed in, no group match | Sent to `/account/access-denied?original_uri=<path>` |
| Signed in, group matches  | The page renders                                     |

After a successful sign-in, CRB reads `redirect_uri` (or `ReturnURL`, for links coming back from IIS-hosted assets) and sends the user back to that page. You do not need to handle this in the login page. Only the path is kept, so any query string on the original page is lost.

These redirects happen in the browser. The server renders an empty page for a user who does not match, and the browser then redirects.

`requireLogin` gates rendering, not content. CRB loads the node's entry into the Redux state before it checks the user, and server-side rendering serialises that state into the page (`window.REDUX_DATA`). So with the classic login or `WSFED_LOGIN`, the entry of a gated CMS page is in the page source even for a signed-out visitor, and anyone with the site's Delivery API token can read published entries too. To hold content back, use [scoped access tokens](DELIVERY_ACCESS_TOKENS.md) with `requireLogin`: the token is only released to signed-in users, and pages render in the browser. That applies to a whole version status or project, not a single route.

With password sign-in, each site keeps its own session. CRB stores it in cookies for the site's host only, so a user signed in on one site signs in again on another.

### Before you start

Work out how users will sign in, because it decides which login page the site needs.

| Users come from                                                                                                  | How they sign in                                                      | Site needs                           |
| ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------ |
| Contensis                                                                                                        | Contensis username and password                                       | The login page in step 3             |
| [AD FS](https://www.contensis.com/help-and-docs/guides/managing-users/single-sign-on/adfs-single-sign-on)        | AD username or email and password, checked by Contensis against AD FS | The login page in step 3             |
| [Azure AD](https://www.contensis.com/help-and-docs/guides/managing-users/single-sign-on/azure-ad-single-sign-on) | On the Contensis sign-in page, which hands over to Microsoft          | A redirect sign-in: `WSFED_LOGIN` in step 3, or [IDP login](IDP_LOGIN.md) |

For AD FS or Azure AD, make sure single sign-on is set up for the Contensis instance; raise a ticket with the Contensis helpdesk if it is not. Background: [Single sign-on overview](https://www.contensis.com/help-and-docs/guides/managing-users/single-sign-on/overview).

With either provider, the first time someone signs in Contensis creates a user with their AD username. If a Contensis user with that username already exists, it becomes an AD user and keeps its groups. Gate by Contensis groups as normal; Azure AD users are also added to the system group _AD Users_.

Then copy the ID of each group you will gate by from Contensis.

## 2. Add the auth config

One file holds the login paths, the group IDs and reusable access rules, so every route uses the same values.

```typescript
// src/app/auth/auth.config.ts
import type { RequireLogin } from '@zengenti/contensis-react-base';

// CRB redirects to these paths, so keep them as they are
export const authPaths = {
  login: '/account/login',
  accessDenied: '/account/access-denied',
};

// Example groups: replace with your own group IDs
export const groups = {
  staff: { id: '<staff-group-id>' },
  student: { id: '<student-group-id>' },
  external: { id: '<external-group-id>' },
};

// A user needs ONE of the listed groups
export const access = {
  signedIn: true,
  staff: [groups.staff],
  student: [groups.student],
  external: [groups.external],
  staffAndStudents: [groups.staff, groups.student],
  everyone: [groups.staff, groups.student, groups.external],
} satisfies Record<string, RequireLogin>;
```

A group can be given as `{ id }`, `{ name }` or both. CRB matches a user's group on its ID **or** its name, so prefer IDs alone: a group can be renamed in the CMS but its ID never changes, and name matching is case-sensitive.

CRB loads up to 100 of the user's groups at sign-in, including groups inherited through other groups, so a user in a child group matches its parent.

## 3. Add the login page

`useLogin` from `@zengenti/contensis-react-base/user` provides everything the page needs; CRB keeps the session and loads the user's groups.

| `useLogin()` returns            | Use                                                             |
| ------------------------------- | --------------------------------------------------------------- |
| `loginUser(username, password)` | Sign the user in against Contensis                              |
| `loginMethod` | `'classic'`, `'wsfed'` or `'idp'`: the sign-in the site is configured for |
| `logoutUser(redirectPath?)`     | Sign out, then go to `redirectPath` (the login page if omitted) |
| `isAuthenticated`               | `true` once signed in                                           |
| `isLoading`                     | `true` while a sign-in or session check runs                    |
| `isError`, `errorMessage`       | A failed sign-in and the message to show                        |
| `user`                          | The signed-in Contensis user, including their groups            |

```tsx
// src/app/templates/login/login.template.tsx
import React, { useState } from 'react';
import { useLogin } from '@zengenti/contensis-react-base/user';

const Login = () => {
  const {
    isAuthenticated,
    isLoading,
    isError,
    errorMessage,
    loginUser,
    logoutUser,
  } = useLogin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  if (isAuthenticated) {
    return (
      <button type="button" onClick={() => logoutUser('/')}>
        Log out
      </button>
    );
  }

  return (
    <form
      noValidate
      onSubmit={e => {
        e.preventDefault();
        if (username && password) loginUser(username, password);
      }}
    >
      {isError && <p role="alert">{errorMessage}</p>}
      <label htmlFor="username">Username or email</label>
      <input
        id="username"
        autoComplete="username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit" disabled={isLoading}>
        Log in
      </button>
    </form>
  );
};

export default Login;
```

### Signing in on the Contensis sign-in page instead (`WSFED_LOGIN`)

The form above signs users in with a Contensis username and password. Azure AD users have no password to type there, so they need to sign in on the Contensis sign-in page instead. Contensis and AD FS users do not need this, but a site can use it rather than host its own form.

With `WSFED_LOGIN` on, CRB skips `/account/login` and redirects signed-out users to the Contensis sign-in (`<cms>/authenticate/`, client `WebsiteAdfsClient`) using `oidc-client`. Calling `loginUser` also starts that redirect, and `logoutUser` signs out through `<cms>/authenticate/logout`. CRB has no code for any identity provider: Contensis's sign-in page offers the provider, and sends the user back to the site with a `securityToken` that CRB exchanges for the session.

CRB compares the value with the **string** `'true'`, so the boolean `true` does not turn it on. Where CRB reads it depends on the build:

- **Development**: the `WSFED_LOGIN` constant, set in `webpack/define-config.js` as `WSFED_LOGIN: 'true'`.
- **Production**: `window.WSFED_LOGIN` (or `global.WSFED_LOGIN` on the server). CRB does not set this itself, so the app must.

> Not yet used on a live project. Test the production build before relying on it.

## 4. Add the access denied page

Users signed in without a matching group land here. Offer a way to switch account.

```tsx
// src/app/templates/accessDenied/accessDenied.template.tsx
import React from 'react';
import { useLogin } from '@zengenti/contensis-react-base/user';
import { authPaths } from '~/auth/auth.config';

const AccessDenied = () => {
  const { isAuthenticated, logoutUser } = useLogin();

  return (
    <main>
      <h1>Access denied</h1>
      <p>You do not have permission to view this page.</p>
      {isAuthenticated ? (
        <button type="button" onClick={() => logoutUser(authPaths.login)}>
          Sign in as a different user
        </button>
      ) : (
        <a href={authPaths.login}>Sign in</a>
      )}
    </main>
  );
};

export default AccessDenied;
```

## 5. Register the account routes

Both pages are static routes with `fetchNode: false`, so the app does not load a Site View node's content for them. Keep it that way for the access denied page: on a site using scoped access tokens, a page that fetches content would request the token again and redirect back to itself.

```typescript
// src/app/auth/account.routes.ts
import type { StaticRoute } from '@zengenti/contensis-react-base';
import { authPaths } from './auth.config';
import Login from '~/templates/login/login.template';
import AccessDenied from '~/templates/accessDenied/accessDenied.template';

const accountRoutes: StaticRoute[] = [
  { path: authPaths.login, fetchNode: false, component: Login },
  { path: authPaths.accessDenied, fetchNode: false, component: AccessDenied },
];

export default accountRoutes;
```

Spread `accountRoutes` into your static routes, shown in the next step.

### Add the Site View nodes

Unless the home node is a partial match root, a path only reaches the site's Block when a Site View node covers it. In Contensis, add an `account` node under home with `login` and `access-denied` nodes beneath it, and set each one's renderer to the site's Block.

The same applies to every gated static route, such as `/my-account` or `/staff/dashboard`: each needs a node with its renderer set to the site's Block.

## 6. Gate static routes

Add `requireLogin` with one of the access rules from the config. A shared defaults object keeps a group of pages consistent.

```typescript
// src/app/routes/staticRoutes.ts
import type { StaticRoute } from '@zengenti/contensis-react-base';
import accountRoutes from '~/auth/account.routes';
import { access } from '~/auth/auth.config';
import { MyAccount, StaffDashboard, Notices } from '~/templates';

const staffOnly = { requireLogin: access.staff, fetchNode: false };

const staticRoutes: StaticRoute[] = [
  ...accountRoutes,

  // Any signed-in user
  {
    path: '/my-account',
    fetchNode: false,
    requireLogin: access.signedIn,
    component: MyAccount,
  },

  // Staff only
  { ...staffOnly, path: '/staff/dashboard', component: StaffDashboard },

  // Staff or students
  {
    path: '/notices',
    fetchNode: false,
    requireLogin: access.staffAndStudents,
    component: Notices,
  },

  // ...the project's existing routes
];

export default staticRoutes;
```

## 7. Gate CMS-driven pages

Pages editors create in Site View are gated by content type or by section.

| Approach          | Gates                                      | Use when                                                   |
| ----------------- | ------------------------------------------ | ---------------------------------------------------------- |
| Content type      | Every entry of that type, wherever it sits | A page type is always private, such as a staff policy page |
| Site View section | Every node under a path, whatever its type | A whole area is private, such as `/staff`              |

### By content type

```typescript
// src/app/routes/contentTypeRoutes.ts
import type { ContentTypeMapping } from '@zengenti/contensis-react-base';
import { access } from '~/auth/auth.config';
import { StaffPage, StudentPage } from '~/templates';

const contentTypeRoutes: ContentTypeMapping[] = [
  {
    contentTypeID: 'staffPage',
    component: StaffPage,
    requireLogin: access.staff,
  },
  {
    contentTypeID: 'studentPage',
    component: StudentPage,
    requireLogin: access.staffAndStudents,
  },
];

export default contentTypeRoutes;
```

Gating a shared type such as `content` gates every page of that type across the site. Use a dedicated content type for gated pages, or gate a Site View section instead.

### By Site View section

Gate a whole route, such as `/staff`, and every page beneath it, whatever content type each page uses. Editors keep adding pages under the section in Site View, and each new page is gated without a code change.

#### The section page

A matched static route renders its own component, not the content type mapping's. So the section needs one component that looks up the entry's content type mapping and renders that template. `RouteLoader` also returns a static route before its own loading and not-found handling, so the component handles both.

```tsx
// src/app/templates/protectedSection/protectedSection.template.tsx
import React from 'react';
import { useSelector } from 'react-redux';
import type { RouteComponentProps } from '@zengenti/contensis-react-base';
import { routing } from '@zengenti/contensis-react-base/redux';
import ContentTypeMappings from '~/routes/ContentTypeMappings';
import NotFound from '~/pages/NotFound';
import { PageLoader } from '~/components/pageLoader/pageLoader';

const ProtectedSection = (props: RouteComponentProps) => {
  const isLoading = useSelector(routing.selectors.selectRouteLoading);
  const isNotFound = useSelector(routing.selectors.selectIsNotFound);

  if (isLoading) return <PageLoader />;

  const mapping = ContentTypeMappings.find(
    m => m.contentTypeID === props.contentTypeId
  );
  if (isNotFound || !mapping) return <NotFound />;

  const Template = mapping.component;
  return <Template {...props} />;
};

export default ProtectedSection;
```

Point the imports at your project's own mappings, and the same `notFoundComponent` and `loadingComponent` the app passes to `RouteLoader`. A static route component receives the same props as a content type component (`projectId`, `contentTypeId`, `entry`, `mappedEntry`, `isLoggedIn`), so the template renders as it would anywhere else.

#### The section routes

Each section needs two static routes: its root and everything under it. `fetchNode: true` loads the Site View node and its entry as normal. Leave out `entryMapper`: CRB then maps the entry with its content type mapping's `entryMapper`, so each template gets the `mappedEntry` it expects.

```typescript
// src/app/auth/protected.routes.ts
import type { RequireLogin, StaticRoute } from '@zengenti/contensis-react-base';
import { access } from './auth.config';
import ProtectedSection from '~/templates/protectedSection/protectedSection.template';

const protectSection = (
  path: string,
  requireLogin: RequireLogin
): StaticRoute[] =>
  [path, `${path}/*`].map(p => ({
    path: p,
    fetchNode: true,
    requireLogin,
    component: ProtectedSection,
  }));

const protectedRoutes: StaticRoute[] = [
  ...protectSection('/staff', access.staff),
  ...protectSection('/students', access.student),
  ...protectSection('/externals', access.external),
];

export default protectedRoutes;
```

Spread them into your static routes next to `accountRoutes`, above any catch-all routes:

```typescript
// src/app/routes/staticRoutes.ts
import accountRoutes from '~/auth/account.routes';
import protectedRoutes from '~/auth/protected.routes';

const staticRoutes: StaticRoute[] = [
  ...accountRoutes,
  ...protectedRoutes,
  // ...the project's existing routes
];
```

Matching is by path segment, so `/staff/*` gates `/staff/policies` but not `/staff-directory`. Each section's root, such as `/staff`, needs a Site View node with its renderer set to the site's Block, as does every page editors add beneath it.

Gate a section with static routes, not by returning `requireLogin` from `withEvents.onRouteLoaded`. That return value triggers the redirects, but `RouteLoader` only checks a static route's or content type mapping's `requireLogin` before it renders, so the page would render for a signed-out visitor, including on the server.

#### What the section gate does not hide

As with every gated route, the entry is still in the page source; see [How it works](#1-how-it-works).

A signed-in user outside the section's groups fails the static route's check, and `RouteLoader` falls back to the content type mapping. If the mapping has no `requireLogin`, the page renders until the browser redirects them to access denied. Close that gap only by also gating the content types, which gates them everywhere on the site.

When a static route and a content type mapping both set `requireLogin`, CRB lets the user in if they match either list. A user who matches only the mapping's groups sees the mapping's component rather than the static route's.

## 8. Testing

Run these checks on each site once setup is done. The _Wrong password_ and _Separate sign-in_ checks apply to password sign-in only; with `WSFED_LOGIN` (Azure AD) the identity provider's session can sign a user straight back in. Use a separate private browsing window for each test user so no session carries over. Create a test user for each group you gate by, plus one with none of them.

### Each gated area

| Check                           | How                                                                 | Expected                                                    |
| ------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------- |
| Signed out                      | Open the gated page                                                 | Redirect to `/account/login?redirect_uri=` the page         |
| Return after login              | Sign in from that login page with an allowed user                   | Back on the original page, content showing                  |
| Wrong group                     | Sign in as a user outside the listed groups, open the page          | Redirect to `/account/access-denied?original_uri=` the page |
| Right group, direct load        | Open the page by URL and refresh it                                 | Page renders                                                |
| Right group, in-site navigation | Reach the page from a link on another page                          | Page renders                                                |
| Content type gating             | Open entries of the gated type in two different places in Site View | Both gated                                                  |
| Section gating                  | Open the section's root page and a page two levels down             | Both gated                                                  |
| Section templates | Open section pages of different content types as an allowed user | Each renders with its own template |
| Section 404 | Open a path under the section with no Site View node, as an allowed user | The site's 404 page |

### Each site

| Check              | How                                                         | Expected                               |
| ------------------ | ----------------------------------------------------------- | -------------------------------------- |
| Wrong password     | Sign in with a bad password                                 | Error message shown, still signed out  |
| Log out            | Log out, then open a gated page                             | Redirect to login                      |
| Separate sign-in   | Sign in on one site, then open a gated page on another      | Asked to sign in again                 |
| Public pages       | Browse ungated pages signed out                             | No login prompt anywhere               |
| Account pages load | Open `/account/login` and `/account/access-denied` directly | Both pages render, not a Contensis 404 |
