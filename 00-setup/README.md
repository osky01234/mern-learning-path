# 00 · Setup (Windows)

⏱️ About 3 hours · 🎯 Goal: all your tools installed, this repo on your computer *and* on your own GitHub account.

Don't rush this. A good setup saves you hours of frustration later. Follow each step **in order**.

---

## What you're installing and why

| Tool | What it is | Why you need it |
| ---- | ---------- | --------------- |
| **Windows Terminal** | A window where you type commands | Developers use the terminal constantly |
| **Git** (+ Git Bash) | Saves snapshots of your code | Undo mistakes, share code, every job uses it |
| **VS Code** | A code editor | Where you'll write all your code |
| **Node.js** (+ npm) | Runs JavaScript outside the browser | Runs your servers, tools, and the exercise checks |
| **GitHub account** | A website that stores Git projects online | Backup, portfolio, how teams share code |
| **Chrome or Edge** | A web browser with DevTools | You'll inspect and debug your pages |

---

## Step 1: Windows Terminal

On **Windows 11** it's already installed. Press the Windows key, type `Terminal`, and open it.

On **Windows 10**, install it from the Microsoft Store (search "Windows Terminal").

> You can also install most of the tools below with **winget**, Windows' built-in installer, by typing the command shown in each step into Terminal. If winget gives you trouble, use the normal download link instead. Both work.

---

## Step 2: Install Git

1. Go to **https://git-scm.com/downloads/win** and download the installer. *(Or run: `winget install --id Git.Git -e`)*
2. Run it. The defaults are mostly fine, but **change these screens**:
   - **"Choosing the default editor used by Git"** → pick **"Use Visual Studio Code as Git's default editor"**
   - **"Adjusting the name of the initial branch"** → pick **"Override the default branch name"** and type `main`
   - Everything else: keep the default and click Next.
3. This also installs **Git Bash**, a terminal that understands the same commands used on Mac and Linux servers. **We'll use Git Bash for everything in this course**, so commands in tutorials will work for you as-is.

**Check it worked.** Close and reopen Terminal, then type:

```bash
git --version
```

You should see something like `git version 2.5x.x`. Any version is fine.

### Tell Git who you are

Git stamps your name on every snapshot (called a **commit**). Run these, using **your** name and the email you'll use for GitHub:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

---

## Step 3: Install VS Code

1. Go to **https://code.visualstudio.com** and download for Windows. *(Or run: `winget install --id Microsoft.VisualStudioCode -e`)*
2. Run the installer. On the "Select Additional Tasks" screen, **tick all of these**:
   - ✅ Add "Open with Code" action to Windows Explorer file context menu
   - ✅ Add "Open with Code" action to Windows Explorer directory context menu
   - ✅ Add to PATH
3. Open VS Code and take the quick welcome tour if it offers one.

**Useful shortcuts to learn now:**

| Shortcut | What it does |
| -------- | ------------ |
| `Ctrl + `` ` `` | Open/close the built-in terminal (the key above Tab) |
| `Ctrl + P` | Quickly open any file by typing part of its name |
| `Ctrl + Shift + P` | Command palette: search for any VS Code action |
| `Ctrl + S` | Save |
| `Ctrl + /` | Comment/uncomment a line |
| `Alt + ↑ / ↓` | Move a line up/down |
| `Ctrl + D` | Select the next match of the selected word (multi-cursor!) |

---

## Step 4: Install Node.js (LTS)

1. Go to **https://nodejs.org** and download the **LTS** version ("Long-Term Support", the stable one) as the **Windows Installer (.msi)**. At the time this repo was written, that's **Node.js 26**. *(Or run: `winget install OpenJS.NodeJS.LTS`)*
2. Run the installer with the default options.
   - If you see a checkbox about **"Automatically install the necessary tools"** (Chocolatey/build tools), **leave it unticked**. You don't need it.
3. **Close and reopen** Terminal (new installs aren't seen by already-open terminals).

**Check it worked:**

```bash
node -v
npm -v
```

You should see `v26.x.x` (or newer) and a version number for npm. This course needs **Node 22.22 or newer**.

> **npm** is Node's package manager. It downloads code libraries (called **packages**) that other people wrote, like Express and React. It comes with Node automatically.

---

## Step 5: Create a GitHub account

1. Go to **https://github.com** and sign up. Pick a professional username: it'll be on your resume one day (e.g. `firstname-lastname`, not `xXgamer420Xx`).
2. Verify your email.
3. Optional but recommended: turn on two-factor authentication in **Settings → Password and authentication**.

---

## Step 6: Put this repo in a good place on your computer

You probably received this repo as a **zip file**.

1. Create a folder for all your code, **outside OneDrive**: for example `C:\Users\YourName\code`.

   > ⚠️ **Don't keep code in OneDrive-synced folders** like Documents or Desktop. OneDrive tries to sync the thousands of tiny files in `node_modules` and makes everything slow or broken.

2. Unzip it there, so you end up with a `C:\Users\YourName\code\mern-learning-path` folder that directly contains `README.md`, `ROADMAP.md`, `00-setup`, and the other folders. (If you see a folder inside a folder with the same name, move the inner one up.)
3. In File Explorer, right-click the `mern-learning-path` folder → **"Open with Code"**.
4. VS Code may ask **"Do you trust the authors?"** → Yes.
5. VS Code will suggest **recommended extensions** (bottom-right popup). Click **Install**. If you missed it: `Ctrl+Shift+P` → "Show Recommended Extensions" → install them all:
   - **Prettier**: formats your code neatly every time you save
   - **Error Lens**: shows errors right on the line where they happen
   - **Live Preview**: shows your HTML pages and refreshes on save
   - **REST Client**: test your APIs from inside VS Code (module 10+)
   - **MongoDB for VS Code**: browse your database (module 11+)

---

## Step 7: Open the terminal in VS Code and install dependencies

1. In VS Code press `` Ctrl + ` `` to open the terminal. It should open **Git Bash** (this repo sets that for you). You'll see a `$` prompt.
   - If it opened PowerShell instead, click the **˅** arrow next to the **+** in the terminal panel → **Git Bash**.
2. Install this repo's dependencies:

   ```bash
   npm install
   ```

   This reads `package.json` and downloads the packages into a `node_modules` folder. You'll do this for every JavaScript project you ever download.

3. Run your **first check**:

   ```bash
   npm run check -- 00-setup
   ```

   You should see green ✅ ticks. If something is red ❌, the message tells you what's wrong. Fix it and run it again.

---

## Step 8: Push this repo to YOUR GitHub

Now let's get a copy on GitHub so your work is backed up and visible.

1. On GitHub, click the **+** (top right) → **New repository**.
2. Name it `mern-learning-path`. Leave it **Public** (it's your portfolio of progress!).
3. **Don't** tick "Add a README", ".gitignore", or "license" (this repo already has them).
4. Click **Create repository**.
5. Back in the VS Code terminal, run these (replace `YOUR-USERNAME`):

   ```bash
   git status
   git remote add origin https://github.com/YOUR-USERNAME/mern-learning-path.git
   git branch -M main
   git push -u origin main
   ```

6. A browser window pops up asking you to sign in to GitHub. That's **Git Credential Manager** (it came with Git), so sign in and approve.
7. Refresh your repo page on GitHub. Your files are there! 🎉

> **If `git status` says "not a git repository":** the zip didn't include the hidden `.git` folder. No problem, just create a fresh one:
> ```bash
> git init
> git add .
> git commit -m "Start my MERN learning path"
> ```
> Then do step 5 again.

From now on, your daily routine at the end of each session is:

```bash
git add .
git commit -m "Describe what you did, e.g. Finish strings exercise"
git push
```

You'll understand exactly what those commands do in module 02.

---

## Step 9: Get to know your browser's DevTools

Open Chrome or Edge and press **F12** (or right-click any page → **Inspect**). This is DevTools, a developer's best friend. You'll use these tabs the most:

- **Elements**: see and live-edit the HTML and CSS of any page
- **Console**: see errors and run JavaScript
- **Network**: see every request the page makes to servers

Try this: go to any website, open DevTools → Elements, double-click some text and change it. You just "hacked" the page (only on your screen; refresh and it's back). 😄

---

## ✅ Checklist

- [ ] `git --version`, `code --version`, `node -v`, `npm -v` all print versions
- [ ] `npm run check -- 00-setup` is all green
- [ ] Your `mern-learning-path` repo is on GitHub
- [ ] You opened DevTools and poked around

---

## 🆘 Troubleshooting

**"command not found" / "is not recognized" right after installing something**
Close **all** terminal windows and VS Code, then reopen. If it still fails, restart your computer (this refreshes your PATH, the list of places Windows looks for programs).

**PowerShell says "running scripts is disabled on this system"** (when typing `npm`)
Use Git Bash instead (recommended). Or, in PowerShell, run this once:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

**`npm install` fails with permission or EPERM errors**
Make sure the folder isn't in OneDrive and VS Code isn't running as Administrator. Close VS Code, delete the `node_modules` folder, reopen, and try again. Antivirus software can also interfere; try again after a minute.

**`git push` asks for a password and rejects it**
GitHub doesn't accept account passwords in the terminal. Make sure you installed Git with the default **Git Credential Manager** option, then run `git push` again and sign in through the browser window.

**Still stuck?** See [guides/getting-unstuck.md](../guides/getting-unstuck.md), or ask your brother. That's what family's for.

---

Next up: **[01 · How the Web Works →](../01-how-the-web-works/)**
