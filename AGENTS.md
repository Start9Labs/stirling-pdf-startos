# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never apply a password rotation by rewriting `store.json` alone** — `SECURITY_INITIALLOGIN_*` creates the account only while Stirling PDF's user table is empty, so the new password would not reach the application.
