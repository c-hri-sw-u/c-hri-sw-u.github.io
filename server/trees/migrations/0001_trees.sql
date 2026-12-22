-- One row per tree, in the order they were planted. A tree is only a seed: the page grows it from that.
CREATE TABLE trees (
  id INTEGER PRIMARY KEY,
  seed INTEGER NOT NULL,
  day TEXT NOT NULL
);
-- Who has planted today, as a keyed hash. Kept apart from the trees, and cleared when a new day's first tree comes.
CREATE TABLE planters (
  day TEXT NOT NULL,
  who TEXT NOT NULL,
  PRIMARY KEY (day, who)
) WITHOUT ROWID;
