# CLA signatures

The CLA workflow (.github/workflows/cla.yml on main) keeps everyone who has signed CLA.md in
signatures/v1/cla.json on this branch. Edit it only to fix a mistake.

vercel.json turns Vercel off for this branch: there is no site here, so every signature commit
would otherwise fail a preview build.
