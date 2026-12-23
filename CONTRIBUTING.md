# Adding and fixing links

Each area of the map has one file in [links/](links). To change a link, edit its file on GitHub and open a pull request. The map reads the files directly, so it needs no build.

A link is one row in the table under its topic:

```
| [Linux Upskill Challenge](https://linuxupskillchallenge.org/) | Linux Upskill Challenge | Course | Free | ~20 h |
```

- **Link**: the title, and the address of the page itself, not a shortened or search link.
- **From**: who made it.
- **Type**: `Article`, `Video`, `Course`, `Lab`, `Book`, `Reference` or `Tool`.
- **Price**: what a new visitor pays, such as `$40`, `From $40` or `$17/month`. Other currencies work too, such as `£30`. Use `Free` when no sign-up is needed, `Free account` when it is, and `Free to audit` when the lessons are free but the certificate is not.
- **Time**: how long it takes to finish, such as `45 min`, `2 h` or `2 h 30 min`. Put `~` in front of an estimate. Use `as needed` for references and tools.

The page shows links in the order of the file. Put free links above paid ones, and short ones above long ones.

To add several links, run

```
python3 tools/add.py
```

This goes through the topics that have no links yet, asks for each detail and puts the row in the right place. To add to a topic that already has links, put its name after the command, such as `python3 tools/add.py "Core protocols"`.

## The start link

Each topic can name one link to start with, on a line above its table:

```
**Start with this:** [Linux Upskill Challenge](https://linuxupskillchallenge.org/). Twenty-one daily lessons on a server of your own.
```

- Choose the link you would keep if this topic could have only one. It has to be in the topic's table, with the same title, and free if the topic has free links.
- Give the reason in one short sentence: what the link covers, or what you do in it.
- If you change someone's pick, say in the pull request which of the two you have used.

To pick one by number, run

```
python3 tools/add.py --start "Topic name"
```

With the name of a job instead, such as `"Penetration tester"`, it goes through the ones that are missing in that plan. Without a name, it goes through every topic that has no start link yet.

The [plans](plans) are made from the start links. After you change one by hand, or its price or time, run `python3 tools/plans.py` to rewrite them. The boxes you have ticked stay ticked.

## What makes a good link

- You have used it, and would send it to a friend who is learning this topic.
- It teaches the topic rather than selling a product.
- It is not an affiliate link, a referral link or a pirated copy.
- About six links are enough for one topic. When a topic is full, replace the weakest link and say why.

## Certifications

Three files hold them, and the top of each explains its format:

- `tools/certs.txt` has the price, study time, yearly cost and experience of each certification, and the topics that its exam covers.
- `tools/jobs.txt` says which ones each plan lists.
- `tools/demand.txt` has the number of job ads that name each one.

After a change, run `python3 tools/build.py`. It stops and tells you if something does not fit.

Each plan names one certification to start with, going by its price, the experience it asks for and how often it comes up. A certification can join a plan if its exam covers at least one of the steps, and one of these is true:

- At least 5% of the ads for that job name it.
- It is often recommended for that job. Put `+` after it in `jobs.txt`, and add the survey, forum or career guide to your pull request. Leave out what the seller says about its own exam.
- It covers at least a third of the plan. Put `~` after it.

**Prices** come from the provider's own page, for someone who is not a member. For the yearly cost, spread the price of renewing: an exam that costs $300 and has to be passed again every three years is `$100 (by passing it again)`.

**To count again**, find open ads by job title. The first count took them from [job-board-data](https://github.com/Riley-Dorrington/job-board-data), and kept the companies that hire through Greenhouse, Lever or Ashby, because those let anyone read the full text of an ad. Count a certification once per ad, wherever the ad names it, and count an ad that is posted twice as one. Look at a few hits for every short name, because letters can mean something else: GSOC is an exam, but in most ads it is a security operations center. Then change the numbers and the date in `demand.txt`, and the same numbers in `README.md`.

Jobs with fewer than 20 ads get no percentages. Mostly technology companies hire through those three boards, so governments, banks and consultancies are mostly missing, and the real share that asks for a certification may be higher.

**The order of the menus** is the order of `jobs.txt` and `certs.txt`, the most popular first.

- Jobs follow how often people searched Google for the title, worldwide, in the last 12 months. Two were placed by hand. Fraud analyst counts for half, because it is mostly a job at a bank. Head of security comes third, although most searches are for that title, because hardly anyone searches for how to become one.
- Certifications follow the job ads for one half, and the same kind of searches for the other.

## Changing topics and jobs

Topics are in `tools/topics.txt` and jobs are in `tools/jobs.txt`. The top of each file explains the format. After a change, run

```
python3 tools/build.py
```

This rebuilds `topics.json`, places the topics on the map and rewrites the plans. If you rename a topic, rename its heading in the links file too. A new area also needs its own links file, named after the area's id.

## Checking a change

```
python3 tools/check.py
```

This checks every row, start link and topic name, and that the plans are up to date. Add `--open` to request every link as well, and the page of every certification, which takes a few minutes. Some sites refuse scripts, so open those by hand.

## Running it on your computer

There is nothing to install or build. In this folder, run

```
python3 -m http.server
```

and open http://localhost:8000.

## Hosting your own copy

1. Fork this project. Keep the hidden, empty `.nojekyll` file: without it, GitHub Pages does not serve the Markdown files that the map reads.
2. In your fork, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then the **main** branch and the **/ (root)** folder.

The map appears at `https://YOUR-NAME.github.io/YOUR-REPO/` after a minute or two. If you use your own domain, set `REPO` at the top of `app.js` so that the "Add one on GitHub" links point to your repository.
