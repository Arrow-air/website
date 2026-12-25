# Website

This website is built using [Docusaurus 2](https://docusaurus.io/), a modern static website generator.

## Contributing

If you want to propose changes on the website, you can fork the repository and make a PR against the `staging` branch. If you are a regular contributor, you will be added to the `webdevelopers` group, which allows you to create a new branch directly on this repository.

Any of the Arrow `webdevelopers` will be able to review your changes and merge the PR once approved. Upon merge, the `staging` branch will automatically trigger a deployment to the arrow [staging environment](https://stg.arrowair.com). Once staging looks good, a PR will be created to the `main` branch, automatically deploying to [production](https://www.arrowair.com).

### Publishing project docs

The website pulls the public docs listed in `external-docs.json` during each build.
The daily **Deploy Staging** run compares the Git trees it imported with the
last production upload. If the docs changed, it requests **Deploy Production**
on `main`. It never promotes the staging branch or needs a token from a project.

Run **Deploy Staging** manually on `staging` to check for changes without
publishing to production. For an immediate release or to restore a missing
`/external-docs-revision.txt`, run **Deploy Production** on `main`.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

#### Local external docs development

To preview website changes while editing docs in a local checkout of `project-quiver`, point the importer at that checkout and run the local-docs dev script:

```bash
EXTERNAL_DOCS_LOCAL_PROJECT_QUIVER=/path/to/project-quiver yarn start:local-docs
```

You can pass either the repository root or its `docs` directory. The script imports once, starts Docusaurus, and watches the local docs for changes so edits are copied into the website dev server without re-cloning GitHub.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.
