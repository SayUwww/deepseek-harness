---
description: "SayUx sidebar and hero branding with the shark-fin mark and wordmark."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-brand-official

English | [中文](README.zh.md)

## Summary

This package gives the SayUx Web shell its blue-grey shark-fin icon and wordmark. The icon is rendered from `src/client/assets/sayux-mark.svg`, a vector trace of the supplied fin reference artwork with a pale grey-blue tile, blue-grey fill, dark outline, and wave. It fills the sidebar, collapsed-rail, and blank-home hero brand seats on every client build profile. The package name and slot ids stay compatible with the upstream DSH plugin composition; only the displayed identity changes.

## Use this package

The Web bundle mounts this package. No additional installation or toggle is required. `sidebar.brand.mark`, `sidebar.brand.name`, and `conversation.hero.brand.mark` are filled with the SayUx identity regardless of `DSH_CLIENT_BUILD_PROFILE`.

The package deliberately does not register `conversation.hero.frame`. The upstream whale background implementation and its frame atlas remain in the source tree for upstream compatibility and are not loaded by the SayUx browser entry.

The display title comes from `DSH_CLIENT_TITLE` in the client build environment. SayUx builds inject `SayUx`; see `sayux/README.md` at the repository root for the downstream brand and upstream-sync rules.

## Model Experience

None. This package contributes browser presentation only and sends no provider request.

## Known Limitations and Deferred Work

- The mark and wordmark are built-in artwork rather than configurable theme values.
- Omitting this package leaves the shell's upstream fallback marks in place.
