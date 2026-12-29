# Maradani Lokesh Kumar: portfolio

A static website built with HTML, CSS and JavaScript. There is nothing to install or build.

| File | What it holds |
|---|---|
| `index.html` | Page text, experience, skills, certifications, education, contact |
| `script.js` | Projects and career graph records (section 1), then the code |
| `style.css` | Design. Colours are at the top |
| `assets/images/profile.jpg` | Photograph in About me, 880 x 1100 |
| `assets/video/hero.mp4` | The animated character at the top of the page |
| `assets/video/hero.jpg` | Still picture of the character, shown while the film loads |
| `assets/images/social-preview.png` | Picture shown when the link is shared, 1200 x 630 |
| `assets/images/projects/` | Project screenshots |
| `assets/resume/resume.pdf` | Resume |
| `assets/icons/` | Browser tab and phone icons |
| `assets/js/motion.min.js` | Motion, the animation library behind Framer Motion. Do not edit |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

To preview on your computer, double-click `index.html`.

## Put the site on GitHub Pages

1. Sign in to GitHub and choose **New repository**.
2. Name it exactly `maradanilokeshkumar.github.io`, set it to **Public**, and create it.
3. On the new repository page, choose **uploading an existing file**.
4. Open the unzipped folder and drag everything inside it (not the folder itself) onto the page.
   `.nojekyll` is hidden on a Mac: press Command + Shift + Period in Finder to see it. If GitHub does
   not accept it, choose **Add file > Create new file**, name it `.nojekyll` and commit it empty.
5. Choose **Commit changes**.
6. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**,
   then `main` and `/ (root)`, and save.
7. After a few minutes the site is live at `https://maradanilokeshkumar.github.io/`.

**Using another address?** Search `index.html` for `https://maradanilokeshkumar.github.io/` and replace
every match. LinkedIn needs these full addresses to show the preview picture. All other paths are relative.

## After you change a file

Browsers keep saved copies of a site for about ten minutes. If one shows the new page with an old saved `style.css`, the layout looks broken.

When you change `style.css`, `script.js` or the character files in `assets/video`, open `index.html`, find every place that says `?v=7`, and raise the number in all of them (`?v=8`, then `?v=9`). Upload `index.html` together with the changed file.

## Change the photograph

Replace `assets/images/profile.jpg`, keeping the same name. A portrait shape works best: 800 x 1000 pixels,
under 200 KB, with your face in the upper half. To resize a photo on a Mac, run this in the site folder:

```bash
sips -s format jpeg -s formatOptions 80 --resampleWidth 800 ~/Downloads/my-photo.jpg --out assets/images/profile.jpg
```

## Update the resume

Replace `assets/resume/resume.pdf`, keeping the same name. If its length changes, edit "Two pages, PDF." in `index.html`.

## Add a project

1. Open `script.js` and find `const PROJECTS = [`.
2. Copy one block from `{` to `},` and paste it where you want the card to appear. The first project gets the wide card.
3. Change the text. Give it a new `id` in lowercase with dashes.
4. Add any of the optional fields listed above `PROJECTS`: `guided` (work you guided), `shared` (team work), `period`, `problem`, `objectives`, `approach`, `challenges`,
   `solutions`, `results`, `learnings`, `images`, `github`, `demo`. Headings appear only for fields you fill in.
5. If the number of projects changes, update "Four projects" and the number under `HIGHLIGHTS` in `index.html`.

```js
{
  id: 'my-project',
  title: 'Project title',
  category: 'Development',
  summary: 'One sentence for the card.',
  problem: 'What was going wrong.',
  role: ['What I did'],
  challenges: ['What was hard'],
  solutions: ['How I solved it'],
  results: ['What improved'],
  flow: [['Source', 'Where data starts'], ['Process', 'What happens'], ['Target', 'Where it lands']],
  stack: ['Ab Initio', 'SQL']
},
```

Put text in straight quotes. If the text itself has an apostrophe, use double quotes around it: `"the team's work"`.
Leave out client names, customer data, internal addresses and source code.

Each case study has its own link, for example `https://maradanilokeshkumar.github.io/#project-data-separation`.

## Update experience

1. In `index.html`, find `EXPERIENCE`. Copy one `<li>` in the timeline, put it first, and move `class="now"` to it.
2. Give the previous role an end date.
3. Add the same role to `ROLES` at the top of `script.js` so the career graph matches.
4. Check the role in the hero and About text, the number of roles in `HIGHLIGHTS`, and `jobTitle` near the top.

The years of experience and the copyright year update themselves.

## Add certification details

In `index.html`, find `CERTIFICATIONS AND EDUCATION` and add this line after a certification's `<h3>`:

```html
<p>Issuer, Month Year. <a href="https://...">Verify</a></p>
```

To add a new certification, copy a whole `<li>...</li>` line in the same list and change the name.
Use `<li class="featured">` for a wider card. Then raise the "certifications earned" number under `HIGHLIGHTS`.

## Change your phone numbers

In `index.html`, search for `class="phones"`. Edit each number twice: in `href="tel:..."` with no spaces, and in the text
that visitors see. To remove a number, delete its whole `<li>...</li>` line.

## Animations

They run by themselves and use whatever you put in `ROLES` and `PROJECTS`. Visitors who ask their device for less motion
do not see them: they get a still picture of the character instead. The site also works normally if
`assets/js/motion.min.js` is missing.

The character is a cartoon made for this site. **Say hi** makes him wave, and the button next to it pauses him.

## Add the site to LinkedIn

1. **Contact info:** open your profile, choose **Contact info**, edit it, and add the address under **Website**.
2. **Featured:** choose **Add profile section > Recommended > Add featured**, then add a link.
3. If the preview picture is missing or old, enter the address in LinkedIn's Post Inspector:
   `https://www.linkedin.com/post-inspector/`.

LinkedIn moves its menus from time to time, so the names may differ slightly.

## Checklist before sharing

- [ ] Your photograph shows under About me, and the character waves at the top
- [ ] The resume opens, downloads, and contains only details you want public
- [ ] Email Me, Copy email address, LinkedIn and GitHub work, and both phone numbers are correct
- [ ] Every menu link goes to its section, on a computer and on a phone
- [ ] Every project opens, and closes with the X, Escape or a click outside
- [ ] Project search and each filter work
- [ ] Light and dark mode are both readable, and your choice is remembered after a reload
- [ ] The Tab key reaches every link and button, with a visible outline
- [ ] Dates and job titles match LinkedIn
- [ ] No client names or confidential details appear
- [ ] Post Inspector shows the title, description and picture
