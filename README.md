<div align="center">

  <h1>temple-edu-scraper</h1>

  <p>
    Temple University Digital Collections Scraper
  </p>

</div>

<br />

<!-- Table of Contents -->

## :notebook_with_decorative_cover: Table of Contents

- [About the Project](#star2-about-the-project)
  - [Environment Variables](#key-environment-variables)
- [Getting Started](#toolbox-getting-started)
  - [Prerequisites](#bangbang-prerequisites)
  - [Run Locally](#running-run-locally)
- [Usage](#eyes-usage)
- [Contributing](#wave-contributing)
  - [Code of Conduct](#scroll-code-of-conduct)
- [License](#warning-license)
- [Contact](#handshake-contact)

<!-- About the Project -->

## :star2: About the Project

<!-- Env Variables -->

### :key: Environment Variables

To run this project, you will need to add the following environment variables to
your `.env` file:

- **App configs:**
  - `LOG_LEVEL`: Log level.
  - `LOG_FILE_PATH`: (Optional) File path to save logs. Default to `scraper.log`.

E.g:

```
# .env
LOG_LEVEL=info
```

You can also check out the file `.env.example` to see all required environment
variables.

<!-- Getting Started -->

## :toolbox: Getting Started

<!-- Prerequisites -->

### :bangbang: Prerequisites

- This project uses [pnpm](https://pnpm.io/) as package manager:

  ```bash
  npm install --global pnpm
  ```

  <!-- Run Locally -->

### :running: Run Locally

Clone the project:

```bash
git clone https://github.com/v-bible/temple-edu-scraper.git
```

Go to the project directory:

```bash
cd temple-edu-scraper
```

Install dependencies:

```bash
pnpm install
```

Build the project:

```bash
pnpm build
```

<!-- Usage -->

## :eyes: Usage

> [!NOTE]
> Supported URLs from `digital.library.temple.edu`:
>
> - Item page: `/digital/collection/<collection>/id/<id>`
> - Image: `/digital/iiif/<collection>/<id>/...`
> - Manifest: `/iiif/info/<collection>/<id>/manifest.json`
>
> A page of a multi-page item downloads the whole item.

```bash
USAGE
  temple-edu-scraper [--outDir value] [--height value] [--width value] [--toPdf] [--ignoreCompleted] [--overwrite] [--fromFile value] <args>...
  temple-edu-scraper --help
  temple-edu-scraper --version

Temple University Digital Collections Scraper

FLAGS
     [--outDir]                               Output directory. Default to "./output/<document-name>"
     [--height]                               Image height in pixels. Default to full size
     [--width]                                Image width in pixels. Default to full size
     [--toPdf/--noToPdf]                      Convert downloaded images to a single PDF file
     [--ignoreCompleted/--noIgnoreCompleted]  Skip downloading if all images already exist in the output directory, or PDF already exists if --toPdf is set
     [--overwrite/--noOverwrite]              Overwrite existing files if they already exist in the output directory
     [--fromFile]                             Path to a text file containing a list of document urls to scrape from Temple Digital Collections (one url per line)
  -h  --help                                  Print help information and exit
  -v  --version                               Print version information and exit

ARGUMENTS
  args...  List of document urls to scrape from Temple Digital Collections
```

> [!NOTE]
> For image size, you should only specify either height or width, but not both.
> This is because the images are served in a way that maintains their aspect
> ratio. If you specify both height and width, the images may be distorted. If
> you want to specify both, make sure you know the original aspect ratio of the
> images.

**Example**:

```bash
pnpm build && ./dist/cli.mjs --outDir ./my-output https://digital.library.temple.edu/digital/collection/p16002coll24/id/1558

pnpm build && ./dist/cli.mjs --fromFile ./document-urls.txt
```

<!-- Contributing -->

## :wave: Contributing

<a href="https://github.com/v-bible/temple-edu-scraper/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=v-bible/temple-edu-scraper" alt="contributors" />
</a>

Contributions are always welcome!

Please read the [contribution guidelines](./CONTRIBUTING.md).

<!-- Code of Conduct -->

### :scroll: Code of Conduct

Please read the [Code of Conduct](./CODE_OF_CONDUCT.md).

<!-- License -->

## :warning: License

This project is licensed under the **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)** License.

[![License: CC BY-NC-SA 4.0](https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png)](https://creativecommons.org/licenses/by-nc-sa/4.0/).

See the **[LICENSE.md](./LICENSE.md)** file for full details.

<!-- Contact -->

## :handshake: Contact

Duong Vinh - [@duckymomo20012](https://twitter.com/duckymomo20012) -
tienvinh.duong4@gmail.com

Project Link:
[https://github.com/v-bible/temple-edu-scraper](https://github.com/v-bible/temple-edu-scraper).
