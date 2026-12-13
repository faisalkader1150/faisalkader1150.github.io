# How to edit your portfolio

Your website is **[faisalkader1150.github.io](https://faisalkader1150.github.io/)**. Its editable source is in **[your GitHub repository](https://github.com/faisalkader1150/faisalkader1150.github.io)**. Sign in to GitHub as `faisalkader1150` before editing.

## Change your writing, skills or contact details

These steps use [GitHub's file editor](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files).

1. Open **[the main portfolio content](https://github.com/faisalkader1150/faisalkader1150.github.io/edit/main/content/portfolio.json)**. This link opens GitHub's file editor.
2. Find the text you want to change. You can use your browser's Find command to search for a sentence from the website.
3. Change the words inside the quotation marks. Keep the surrounding commas, quotation marks, square brackets and braces.
4. Click **Commit changes**, give the update a short description, and commit to `main`. If GitHub asks you to create a branch, create a pull request and merge it after the checks pass.
5. Open **[the publishing workflow](https://github.com/faisalkader1150/faisalkader1150.github.io/actions/workflows/pages.yml)**. When the new run has a green check, open your website and refresh it.

For example, you can replace the words in this line while leaving its punctuation in place:

```json
"headline": "Laser processing and thermal modelling."
```

The site checks the content before publishing. If a check fails, the previous successful website stays online. Open the failed workflow, read the error, and correct the file.

### Add research-interest descriptions

The homepage accepts up to eight research-interest entries. An entry can contain a short title alone, or a title and description separated by `\n`:

```json
"researchInterests": [
  "Ultrafast Laser–Material Interaction\nUnderstanding local heating and material modification during laser processing.",
  "Precision manufacturing"
]
```

Keep each quoted entry on one code line. Type a backslash followed by `n` where you want the title to end; pressing Enter inside the quotation marks makes the JSON invalid. Normal line breaks between separate entries are fine.

The website displays the title as an expandable item. Visitors can click it to read the description. Each complete entry can contain up to five hundred characters.

## Which file controls each part?

| What you want to change | File or section |
| --- | --- |
| Name, introduction, biography and contact details | `content/portfolio.json` → `profile` |
| Project summaries and project cards | `content/portfolio.json` → `projects` |
| Experience, education and skills | `content/portfolio.json` → `experience`, `education`, `skillGroups` |
| Detailed sapphire research description | `content/research.json` → `paragraphs`, `contributions`, `methods`, `tools` |
| Supervisor name and official profile link | `content/research.json` → `supervisor` |
| COMSOL, microscopy and Raman image captions | `content/research.json` → `gallery` |
| Simulation video titles, posters and captions | `content/research.json` → `animations` |
| Portrait | `public/media/faisal-portrait.png` |
| Downloadable CV | `public/media/faisal-kader-cv.pdf` |

Open **[the research editor](https://github.com/faisalkader1150/faisalkader1150.github.io/edit/main/content/research.json)** to update the detailed research page. Keep its gallery categories in the order **COMSOL, Microscopy, Raman**. Keep the internal category IDs unchanged.

## Replace your CV or portrait

Use [GitHub's file upload](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) to replace a prepared public file.

1. Give your new file the same filename as the existing file in the table above.
2. Open **[the media folder](https://github.com/faisalkader1150/faisalkader1150.github.io/tree/main/public/media)** on GitHub.
3. Choose **Add file → Upload files**, upload the replacement and commit the change to `main`.
4. Wait for the publishing workflow's green check. Open the portrait or CV link on your live website to confirm the replacement.

Keeping the filename the same means you do not need to change the website link.

## Add a research image

Prepare a public copy first: remove numerical axes, scales, processing settings, peak labels and metadata. Use a neutral filename such as `model-new-view.png`. Keep the original research file separately.

1. Upload the prepared image to **[the research media folder](https://github.com/faisalkader1150/faisalkader1150.github.io/tree/main/public/media/research)** and commit it.
2. Open `content/research.json`. In the relevant category's `images` array, copy an existing image entry and change its `src`, `title`, `alt` and `caption`.
3. Use a website path such as `/media/research/model-new-view.png` for `src`. A path from your computer, such as a drive letter, will not work for visitors.
4. Place a comma between entries. Do not put a comma after the final entry in an array.

Keep research captions and filenames free of numerical research values. The public gallery is qualitative. Describe what the image shows and identify whether it is an experimental observation, a report visualisation or a calculated COMSOL field.

The laser-processing illustration is a separate website drawing in `components/laser-scene.tsx`. It is used beside the thermal-model image and on the laser-research project card. Changing a microscopy image in the gallery will not replace this illustration.

## Replace a simulation video

The public videos and their poster images are in `public/media/research/`. You can replace them using the same filenames, or add new files and update the `src` and `poster` paths in `content/research.json`.

Use browser-compatible MP4 video. Remove numerical labels and metadata from every frame. Keep the colour range consistent within an animation, and explain any change to playback timing in the caption. Use real simulation frames for model results; identify any explanatory animation as an illustration.

The current clips are local pulse heating, interface von Mises elastic stress and interface signed first principal elastic stress. The stress clips belong to a separate bulk elastic reference model. Keep that distinction in their captions if you replace the movies. The first clip fills a row, and the related stress clips sit side by side on wider screens.

Upload only the prepared public media. Native model files, raw measurements and source reports belong outside this public repository.

## Recover earlier text

Open the file on GitHub and choose **History**. Open an earlier version, copy the text you need, paste it into the current file's editor and commit the correction. The next successful workflow publishes the restored text.

## Edit with VS Code on your computer

The local project is in your `Portfolio/faisal-portfolio-github-pages` folder. If you have edited the website on GitHub since your last local session, pull the current changes before making local edits.

For a local preview, open a terminal in that project and run:

```powershell
npm.cmd run dev
```

Open the local address printed in the terminal. This preview is on your computer. Publishing still requires committing and pushing the finished changes to GitHub.

Before publishing local changes, run:

```powershell
npm.cmd run validate
npm.cmd run check
npm.cmd run build
```

You can also ask Codex to make a specific change, for example: “Update the research introduction in my GitHub portfolio, keep the scientific images unchanged, and publish after checking it.”

GitHub's own instructions cover [editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) and [uploading files](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
