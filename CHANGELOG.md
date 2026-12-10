## [3.0.3](https://github.com/CoCreateJS/plugins/compare/v3.0.2...v3.0.3) (2026-12-10)


### Bug Fixes

* update CoCreate dependency ranges ([b60bfbc](https://github.com/CoCreateJS/plugins/commit/b60bfbcd2f150aa7f730edd813b752b718fbbd06))

## [3.0.2](https://github.com/CoCreateJS/plugins/compare/v3.0.1...v3.0.2) (2026-12-10)


### Bug Fixes

* update dependencies and release automation ([3426e19](https://github.com/CoCreateJS/plugins/commit/3426e19cb83a627354a2f50f95ef48df63a785b0))

## [3.0.1](https://github.com/CoCreateJS/plugins/compare/v3.0.0...v3.0.1) (2026-12-10)


### Bug Fixes

* **release:** load semantic release config as ESM ([50a91b5](https://github.com/CoCreateJS/plugins/commit/50a91b5b973b0182e8059566ae18e2c3343b5579))

# [3.0.0](https://github.com/CoCreateJS/plugins/compare/v2.0.2...v3.0.0) (2026-12-04)


* feat!: use camelCase identity fields ([123f30a](https://github.com/CoCreateJS/plugins/commit/123f30a92036166ed276a86255357ae47208e6ea))


### Bug Fixes

* replace astAsync with evaluateAsync in code and tests ([31e7bec](https://github.com/CoCreateJS/plugins/commit/31e7bec0fcd2d2f04fe0213926c519d0aca291b6))


### BREAKING CHANGES

* Replace organization_id and user_id contracts with organizationId and userId.

## [2.0.2](https://github.com/CoCreateJS/plugins/compare/v2.0.1...v2.0.2) (2026-11-07)


### Bug Fixes

* bump CoCreate dependency versions ([c017276](https://github.com/CoCreateJS/plugins/commit/c017276b5d18ca6985572ccce7e837e3609a1e49))

## [2.0.1](https://github.com/CoCreateJS/plugins/compare/v2.0.0...v2.0.1) (2026-11-05)


### Bug Fixes

* upgrade CoCreate dependencies to v2 ([62039ba](https://github.com/CoCreateJS/plugins/commit/62039ba684ae98802ecedfc6394ec98a269e08eb))

# [2.0.0](https://github.com/CoCreateJS/plugins/compare/v1.4.2...v2.0.0) (2026-11-02)


### Bug Fixes

* add Deno specific entries to .gitignore ([2e77744](https://github.com/CoCreateJS/plugins/commit/2e77744e33cab2968d7f9c2bf41f9dae38f25455))
* await pending plugin initialization ([d500cd2](https://github.com/CoCreateJS/plugins/commit/d500cd23245ddbbca0f31951dd8356888981ee4a))
* bump [@cocreate](https://github.com/cocreate) dependencies ([7893b9e](https://github.com/CoCreateJS/plugins/commit/7893b9ea09c130488553d33bdb4a7c6dd71e68f0))
* bump versions ([e70fdfa](https://github.com/CoCreateJS/plugins/commit/e70fdfadbbebb13880dc1cd2c40d5ade30092f37))
* bump versions ([321063f](https://github.com/CoCreateJS/plugins/commit/321063f9c223b5107629dcf516ea18380e0a5ad5))
* execute plugin configurations directly through AST ([f507b05](https://github.com/CoCreateJS/plugins/commit/f507b05fa7a831f9a7686067f1eaf506543b29e9))
* improve dynamic plugin initialization ([f834366](https://github.com/CoCreateJS/plugins/commit/f834366dda96db9aaf678780f14edbca159f6fb4))
* prevent duplicate plugin initialization ([7e36818](https://github.com/CoCreateJS/plugins/commit/7e368188c7cfd8804b7401cca609989dcfe99d2e))
* remove trailing slash from node_modules entry in .gitignore ([77ec08a](https://github.com/CoCreateJS/plugins/commit/77ec08a37696cba91aea9fcde55a1bd0e644e02c))
* stabilize dynamic plugin initialization ([4bd1763](https://github.com/CoCreateJS/plugins/commit/4bd176386f1e18a5ae865b7df1c19f43c5948b24))
* update git url ([06fdd2d](https://github.com/CoCreateJS/plugins/commit/06fdd2d13142a4614e0f983c0248753df2f0250d))
* update GitHub Actions to use latest versions and sync package.json description ([bf390e2](https://github.com/CoCreateJS/plugins/commit/bf390e24d9dbcb1738358fa6beba2d0546ce94ac))
* update string escape for plugin name checks ([2d99094](https://github.com/CoCreateJS/plugins/commit/2d9909486f23a6b6e38efbd107faa475893c03a4))


### chore

* record package identity migration as breaking ([9926af9](https://github.com/CoCreateJS/plugins/commit/9926af94d90d5330def0245d22348f6616d31188))


### Features

* execute plugin configs through AST ([4e4d3a5](https://github.com/CoCreateJS/plugins/commit/4e4d3a509ea742fcc6b4c62902760438fa9c220c))
* replace uuid import and usage with utils ([f92a5a3](https://github.com/CoCreateJS/plugins/commit/f92a5a33ad9bcdfde6fb75d56dac8f0ff7a6b679))


### BREAKING CHANGES

* Consumers must install @cocreate/plugins and use the renamed CoCreateJS repository identity; the previous package and repository identities are no longer supported.

## [1.4.2](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.4.1...v1.4.2) (2026-07-19)


### Bug Fixes

* set default branch to main ([6252e49](https://github.com/CoCreateJS/CoCreate-plugins/commit/6252e49ac94bf14ba903943788cc443c5a5fd113))

## [1.4.1](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.4.0...v1.4.1) (2026-07-17)


### Bug Fixes

* bump dependencies ([0bcc639](https://github.com/CoCreateJS/CoCreate-plugins/commit/0bcc6392a3f033f26f9d8d1145e10a6df7de7ab2))

# [1.4.0](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.3.1...v1.4.0) (2026-07-17)


### Features

* enhance plugin initialization and resource preloading logic ([ee17bc1](https://github.com/CoCreateJS/CoCreate-plugins/commit/ee17bc12b47c09085cd2527ef18a6fce36f21123))
* improve plugin processing and operator execution logic ([486faa8](https://github.com/CoCreateJS/CoCreate-plugins/commit/486faa81839a49d4958ccb75721b161102cc0168))
* update automated workflow and release configuration for improved semantic release handling ([06e65c9](https://github.com/CoCreateJS/CoCreate-plugins/commit/06e65c9eddd29398f3bd824e295089722faf9fad))

## [1.3.1](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.3.0...v1.3.1) (2026-07-11)


### Bug Fixes

* bump package versions ([3f992ea](https://github.com/CoCreateJS/CoCreate-plugins/commit/3f992ea145328efac344e4f470fe19a87d5209e9))
* clean attribute name for method matching in processPlugin function ([7389d12](https://github.com/CoCreateJS/CoCreate-plugins/commit/7389d12bd6f4206c506456d64341ceef4b304313))
* correct minor typos in code comments and variable names for clarity. ([7e43622](https://github.com/CoCreateJS/CoCreate-plugins/commit/7e4362289c9f51ac6673873802d5b58a7992638e))
* demo plugin initialization syntax and remove redundant tests ([c126bc8](https://github.com/CoCreateJS/CoCreate-plugins/commit/c126bc87edfb9669ea6c8a79e13a0cd0c09a1bd3))
* removed post install and add add packages to apprved list ([548be97](https://github.com/CoCreateJS/CoCreate-plugins/commit/548be977ba710af907ad8e95f7ebcd3a75462326))
* semantic version handling ([7606d54](https://github.com/CoCreateJS/CoCreate-plugins/commit/7606d54cd447a3cf10c3f86d54bca1f0aa7fe1a1))

# [1.3.0](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.2.1...v1.3.0) (2026-03-11)


### Bug Fixes

* Update demo/index.html to test sequential execution of attributes as logic ([d71e0a5](https://github.com/CoCreateJS/CoCreate-plugins/commit/d71e0a562bc48337746583a04bf230f84134f6c7))


### Features

* Refactor plugin initialization to sequentially load resources and execute attributes in DOM order. Add support for direct $this references in attributes. Improve error handling and logging during plugin execution. ([08ecdb2](https://github.com/CoCreateJS/CoCreate-plugins/commit/08ecdb2b2bb8bba2cf3950eb2ef5e7ac77916203))

## [1.2.1](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.2.0...v1.2.1) (2026-03-02)


### Bug Fixes

* Handle case-insensitive plugin global mapping and add support for function reference assignments in plugin properties. ([904a947](https://github.com/CoCreateJS/CoCreate-plugins/commit/904a947abc868937b6e650b62e080d00341272a1))

# [1.2.0](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.1.1...v1.2.0) (2026-02-15)


### Bug Fixes

* improve key validation in executeGenericPlugin function ([447f6d2](https://github.com/CoCreateJS/CoCreate-plugins/commit/447f6d209adea010110c3bc52a17f8b45cb302ea))


### Features

* enhance demo page with improved layout and Bootstrap integration ([a74615e](https://github.com/CoCreateJS/CoCreate-plugins/commit/a74615e27be7c2f40529c5242e6c6e9b839ad020))
* refactor plugin management and enhance dynamic loading capabilities ([4d91958](https://github.com/CoCreateJS/CoCreate-plugins/commit/4d919582934418cfb7bfa9497b6d0dcaf3bf8d10))

## [1.1.1](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.1.0...v1.1.1) (2026-02-09)


### Bug Fixes

* change init function to default export and update parameter handling ([654b623](https://github.com/CoCreateJS/CoCreate-plugins/commit/654b623760446cbd9db55cc216e25a07fe7865e3))

# [1.1.0](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.0.3...v1.1.0) (2026-01-15)


### Features

* add marker to indicate where css files will be inserted ([6b4b030](https://github.com/CoCreateJS/CoCreate-plugins/commit/6b4b0301acdabff19b8cca5968cc67619e417c92))

## [1.0.3](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.0.2...v1.0.3) (2025-12-26)


### Bug Fixes

* update worklow ([8976d08](https://github.com/CoCreateJS/CoCreate-plugins/commit/8976d080f8972e840ff5530d5dfb15f839e9ac5b))

## [1.0.2](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.0.1...v1.0.2) (2025-12-25)


### Bug Fixes

* workflow ([3da40b3](https://github.com/CoCreateJS/CoCreate-plugins/commit/3da40b3572bdc84f1c555b2be4ae5e1fcc1a4533))

## [1.0.1](https://github.com/CoCreateJS/CoCreate-plugins/compare/v1.0.0...v1.0.1) (2025-12-25)


### Bug Fixes

* workflow ([b1478b3](https://github.com/CoCreateJS/CoCreate-plugins/commit/b1478b3b6e014add5a7cb25fe83ce420147450f0))
* workflow ([dbab32c](https://github.com/CoCreateJS/CoCreate-plugins/commit/dbab32cc403943faad190acf2f1b3284f14965b7))

# 1.0.0 (2025-12-25)


### Bug Fixes

* workflow ([044ec07](https://github.com/CoCreateJS/CoCreate-plugins/commit/044ec07b501298a17a61b604f37b9d5e76f1756c))
* workflow ([cb2ec43](https://github.com/CoCreateJS/CoCreate-plugins/commit/cb2ec438b2b1e69f19f0fe29bf11791631d7fb67))


### Features

* Initial Release ([4d46a70](https://github.com/CoCreateJS/CoCreate-plugins/commit/4d46a70880c086733fa175531096d20f04a7f149))
