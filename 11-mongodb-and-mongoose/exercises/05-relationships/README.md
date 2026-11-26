# 05 · Relationships

Model a tiny blog: **users** write **posts**, and posts have **comments**.

- A post **references** its author (`author: ObjectId` with `ref: 'User'`), because users exist on their own and write many posts.
- Comments are **embedded** inside each post, because they belong to that post and are always shown with it.

This is the same pattern your capstone uses: each job application references the user who owns it.

## Tasks

1. In `models.js`, finish the `User` and `Post` schemas (see the TODOs).
2. In `relationships.js`, fill in the numbered steps.
3. Run it from the `11-mongodb-and-mongoose` folder:
   ```bash
   node --env-file=.env exercises/05-relationships/relationships.js
   ```

## ✅ Checklist

- [ ] `User` has a unique, lowercase email
- [ ] `Post.author` references `User`, and comments are an array of embedded sub-documents
- [ ] Without `populate`, `post.author` prints as an ObjectId; with `populate('author', 'name')` it prints the user's name
- [ ] Found all posts by one user
- [ ] Added a comment to a post with `push` + `save`
- [ ] Creating a second user with the same email fails with error code `11000`, and you caught it
- [ ] Looked at the `users` and `posts` collections in Atlas: notice the comments live *inside* each post document
