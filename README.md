<h1 align="center">✨ Lorehaven ✨</h1>

<p align="center"><i>A sanctuary for the devoted fantasy reader</i> 📖</p>

<p align="center">
  <a href="https://lorehaven-app.vercel.app"><b>Visit Lorehaven</b></a>
</p>

<img width="1896" height="1027" alt="Skärmbild 2026-12-06 224455" src="https://github.com/user-attachments/assets/9be12f93-c8b1-49f6-9e1d-89ee1b535710" />


Lorehaven is a full-stack web app and my degree project for the Frontend Developer program at Yrkeshögskolan i Borås. I read a lot of fantasy and romantasy, so I wanted to build something for readers like me: a place to discover new books, keep track of what you're reading and share your thoughts.

## 📚 Features

- Search for fantasy books by title or author
- Browse the most-read books in four subgenres: Romantasy, Dark Fantasy, Epic Fantasy and Urban Fantasy
- Get a random book suggestion on the home page
- Book pages with description, genres and similar books
- Sign in with Google
- Save books to your shelves: Currently reading, To be read and Read
- Rate and review books. Book pages show both Lorehaven's own average rating and the rating from Hardcover

## 🛠️ Tech stack

- **Next.js** (App Router) with **TypeScript**
- **Tailwind CSS** for styling
- **Better Auth** for the Google sign in
- **MySQL** for users, shelves and reviews. Hosted on **TiDB Cloud**, which works like MySQL
- **Hardcover API** (GraphQL) for all book data
- **Vercel** for hosting

## 🕯️ Run it locally

You need Node.js and a MySQL database.

1. Clone the repo and install the packages:
   ```bash
   git clone https://github.com/rebeckajohansson94/lorehaven.git
   cd lorehaven
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your own values. You need a Google Cloud OAuth client and a Hardcover API key.
3. Create a database called `lorehaven` in MySQL.
4. Create Better Auth's tables (user, session, account and verification):
   ```bash
   npx auth@latest migrate
   ```
5. Create Lorehaven's own tables by running `database/schema.sql` in the `lorehaven` database.
6. Start the app:
   ```bash
   npm run dev
   ```
   and open [localhost:3000](http://localhost:3000).

## 🌿 Credits

- Book data from the [Hardcover API](https://hardcover.app)
- Background images created with AI (Google Gemini)

---

<p align="center">© 2026 Rebecka Johansson</p>
