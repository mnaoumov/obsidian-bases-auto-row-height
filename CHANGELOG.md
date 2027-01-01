# CHANGELOG

## 1.3.1

This release has 1 fix and 1 documentation change. 4 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **scroll:** keep the offset when a data update comes right after a scroll

### Documentation

- **agents:** name the packages that tilde ranges hold now

## 1.3.0

This release has 1 new feature, 3 fixes and 2 documentation changes. 10 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **commands:** add `Request a feature` and `Start a discussion`

### Fixed

- **cell-height:** add the submenu when the column menu opens from the header icon
- **settings:** never save the defaults over settings that could not be read
- **notices:** keep plugin notices until read, close update notice on any button

### Documentation

- add .env.example with every key of .env
- **agents:** note that the CI release commit starts no CI run

## 1.2.0

This release has 3 new features and 2 documentation changes. 9 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **settings:** choose which table views get Auto row height by default
- **settings:** link the update notice straight to the repository changelog
- expand a trimmed row from a toggle on its cut cell

### Documentation

- rewrite the README to the four-audience skeleton with the hero film
- build the documentation site from the demo vault

## 1.1.0

This release has 2 new features, 4 fixes and 10 documentation changes. 4 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **auto-row-height:** toggle a table view between Auto and its previous row height from a command
- **auto-row-height:** let each column of an Auto table wrap in full or stop at a few lines

### Fixed

- **cell-lines:** stop the line cap cutting a text box's last line
- **screenshots:** retake the mobile screenshots from the device framebuffer
- **auto-row-height:** keep a one-line Auto row as tall as a Short row
- **deps:** float @mnaoumov/typescript-dev-toolkit to ^11.1.2

### Documentation

- show the Obsidian downloads badge in the README
- sign the license as Michael Naumov
- **readme:** add the missing comma to the Debugging section
- write the remaining command names as code
- write bare command names as code
- write command names as one code span
- say the Open demo vault command is desktop-only
- **readme:** refresh the See also search
- **readme:** add the minimum Obsidian version and CI badges
- **readme:** show the Buy Me a Coffee button in the Support section

## 1.0.2

This release has 1 fix and 3 documentation changes. 7 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **test:** hold the test:coverage gate at 100%

### Documentation

- **agents:** record the community directory listing
- **readme:** say the plugin is in the community directory
- **changelog:** regroup the raw release notes for readers

## 1.0.1

This release has 1 fix and 1 documentation change.

### Fixed

- **auto-row-height:** scroll an embedded Auto table past its fixed-height bottom

### Documentation

- **agents:** record the Obsidian version the embed scroll test ran on

## 1.0.0

This release has 1 documentation change.

### Documentation

- **readme:** link the changelog after the first release

## 0.1.0

This release has 2 new features, 1 fix and 6 documentation changes. 4 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- add an Auto row height that fits Bases table rows to their content
- scaffold `Bases Auto Row Height`

### Fixed

- **auto-row-height:** keep the scroll past the fixed-height bottom

### Documentation

- **readme:** add the landing page, its screenshots and the similar-plugins table
- **agents:** update the Android leg state: the emulator carries Obsidian 1.15.0
- make issue attachments optional and strongly encouraged
- link to the Obsidian resources page
- **agents:** drop the public repo from the not-yet list
- **readme:** point bug reports at the Report a bug command
