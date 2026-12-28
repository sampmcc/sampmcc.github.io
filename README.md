# sammccracken.com

Plain HTML and CSS. Nothing to install, build or update.

## Put it online

1. On GitHub, create a **public** repository named exactly `sampmcc.github.io`
   (your GitHub username, then `.github.io`).
2. Choose **Add file > Upload files**. Open this folder, select everything inside it
   (including the `images` and `files` folders), drag it in, and commit.
3. In **Settings > Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Check the site at https://sampmcc.github.io before touching your domain.

## Move your domain (last)

1. **GitHub first:** in **Settings > Pages > Custom domain**, enter `www.sammccracken.com` and save.
2. Then, where your domain's DNS is managed, delete the records that point to Tumblr and add:

   | Type  | Name  | Value                |
   |-------|-------|----------------------|
   | CNAME | `www` | `sampmcc.github.io`  |
   | A     | `@`   | `185.199.108.153`    |
   | A     | `@`   | `185.199.109.153`    |
   | A     | `@`   | `185.199.110.153`    |
   | A     | `@`   | `185.199.111.153`    |

   Leave any MX or TXT records alone.
3. When **Enforce HTTPS** becomes available on the Pages screen, turn it on. This can take up to 24 hours.
4. Once the new site loads at your domain, you can retire the Tumblr.

GitHub's guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Everyday edits

- **Add a project:** open `work.html`, copy one `<article>` block, change the text, put the image in `images/`.
- **Add a publication:** open `writing.html`, copy one `<li>` line.
- **Update the CV:** replace `files/sam-mccracken-cv.pdf` and keep the same file name, so links always reach the newest version.
- **Change the menu:** it is repeated near the top of each page.
- **Colors:** the first lines of `style.css`.

Everything in a public repository is visible to anyone, so keep phone numbers and drafts out of it.
