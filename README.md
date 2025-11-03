# Repro for Nx regression - discovering dependencies based on git/github references

The fixture in `git-hosted-sibling-committish` is taken exactly as is from the lerna unit tests.

The two workspaces in `nx-21.5.3` and `nx-later-than-21.5.3` show the regression:

- `nx-21.5.3` is using Nx 21.5.3 and produces the correct project graph with a populated dependencies collection
- `nx-later-than-21.5.3` is using any Nx version later than `21.5.3` (in this case `22.0.2`) and produces the incorrect project graph with an empty dependencies collection

It was confirmed that the first bad version was `21.6.1` (`21.6.0` never existed).

Run `npm run start` to see the basic project graph outputs for each Nx version.
