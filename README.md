# The old screens of Scope

The React screens that [Scope](https://github.com/sdnit-se/scope) had first. They are a program of their own, which talks to a Scope over the web. New work goes into the
screens that Scope brings itself.

- `./check.sh` installs, checks, tests and builds all of it, and `./check.sh build` only builds. What comes of it lies in `build`.
- `FRONT=$PWD/build ../scope/start company -- $PWD/look.ts /objects/companies` shows a page with an invented company behind it, with a clone of Scope beside this one.
- `./deploy WORKER --account ID` puts them at Cloudflare. After `./deploy crm pages WORKER` in Scope, the next version of that company gives them out. On a server of your own,
  set `SCOPE_FRONT` to the folder `build`.

`client/scope.ts` is what a Scope says it can do, as its address `/scope.ts` gives it. `scope.commit` names the Scope that the tests read, and every night they read the newest.

## Where it comes from

These screens began as those of [Twenty](https://github.com/twentyhq/twenty), the open-source CRM, at its version 2.54.0, and have been changed since November 2026. The history up to
December 2026 is in [scope-fork](https://github.com/sdnit-se/scope-fork), and that of the last days in [scope](https://github.com/sdnit-se/scope).

They are offered to everybody under Twenty's licence, [AGPLv3 with the exceptions it lists](LICENSE). They hold none of the files that Twenty sells under its Enterprise licence. They are
not affiliated with Twenty.com or endorsed by it, and "Twenty" is [their trademark](.github/TRADEMARK.md).
