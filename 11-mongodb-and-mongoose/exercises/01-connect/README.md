# 01 · Connect

Connect to your Atlas database for the first time. 🎉

## Before you start

Make sure you've done section 2 ("Set up MongoDB Atlas") of the [lesson](../../README.md): Atlas cluster created, database user made, network access allowed, and `11-mongodb-and-mongoose/.env` containing your `MONGODB_URI`.

## Tasks

Fill in the TODOs in `connect.js`, then run it **from the `11-mongodb-and-mongoose` folder**:

```bash
cd 11-mongodb-and-mongoose
node --env-file=.env exercises/01-connect/connect.js
```

Expected output (your names will differ):

```
⏳ Connecting...
✅ Connected to database "learning" on cluster0-shard-00-01.abc123.mongodb.net
📂 Collections: (none yet)
👋 Disconnected
```

## ✅ Checklist

- [ ] The script prints a helpful message and exits if `MONGODB_URI` is missing (try running it without `--env-file=.env`!)
- [ ] It connects and prints the database name
- [ ] It lists the collections (empty for now)
- [ ] It always disconnects, even if something fails (use `finally`)

## Common errors

| Error | Fix |
| ----- | --- |
| `bad auth : authentication failed` | Wrong username or password in the connection string. Check the **database user** (not your Atlas login). Remember to remove the `< >`. |
| `Could not connect to any servers` / timeout | **Network Access** in Atlas doesn't allow your IP. Add `0.0.0.0/0` for now. Also check you're online. |
| `Invalid scheme, expected connection string to start with "mongodb://"` | `MONGODB_URI` is empty or malformed. Did you use `--env-file=.env` and run from the right folder? |
| `querySrv ENOTFOUND` | A typo in the cluster address, or your network blocks DNS lookups. Try another network (e.g. your phone's hotspot). |
