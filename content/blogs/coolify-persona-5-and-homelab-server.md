---
type: blog
title: "Coolify, Persona 5, and Homelab Server"
description:
pubDate: 2026-12-19
updatedDate:
tags: ["Homelab", "Gaming", "Movies"]
---

This winter break is the first break after my first quarter at UC Davis, and to
be honest, I need this break. I realized there are so many things that I
couldn't do, or didn't think of, while the term was going on.

A few weeks before the end of the quarter, I picked up a game again after not
playing it for like 6 months (it's _Where Winds Meet_). I loved it, I even had
to bring my PC home over Thanksgiving break just to keep playing it. One thing I
noticed about myself is that in recent years, I don't even want to look for
games to play by myself. All of the games I am playing now are recommendations
from my friends, and I either play with them, or stream my gameplay for them to
watch.

That was the case with _Persona 4 Golden_ over the summer too. I played
virtually every night, and my friends would be watching my screenshare in the
Discord voice chat. And in case you're wondering, yes, I absolutely love P4G and
everything about it, from the story to the music.

So of course, this winter break, I came home with the plan of starting another
game of the franchise, and my friends told me to play **_Persona 5 Royal_**
next, to get used to the combat system that _Persona 3 Reload_ would then
follow.

## But before any of that...

Something happened. Basically, I had a big refactor of
[Discord Status as Image](https://disi.fyi) (read this
[blog](/blogs/discord-status-as-image-to-develop-what-matters) to see what it is
and why I developed it), and it turned out great. The app can now deliver status
cards in `.svg` format, and the whole rendering process is now optimized,
removing the need of a headless browser like Playwright. After this refactor
came another question: what can I do to make the CI/CD process for this app
better? And also, is there a way to create different preview pages for different
branches with the corresponding backend (a quarter of working with
[Expresso](https://expressodavis.org) changed how I approached app
infrastructure completely)? And that led me to [Coolify](https://coolify.io/); I
wish I knew about the existence of such a tool sooner.

A little bit about Coolify. It describes itself as "the self-hostable
alternative to Vercel, Heroku, Netlify and Railway," and it is. With Coolify,
it's so easy to deploy my backend services without spinning up Docker containers
manually or setting up my own GitHub webhooks to check for changes—Coolify
handles all of that. And another great thing is that it comes with pre-built
Docker Compose files for a lot of different services; I can just deploy anything
with a click of a button, and that ease encouraged me to work on my homelab
server again, doing more than just running backend for apps.

## My own media server, a.k.a an upgrade to my homelab server

For the longest time I have always wanted to run my own media server, putting
movies, TV shows, and music onto it and allowing my friends to visit and
watch/listen. I have a big collection of some movies I like stored on my PC, as
well as some TV shows and lots of Japanese lossless music too (don't ask me how
I got them). But there was a catch: I can't serve media directly from my PC
because I need to use it for many other tasks, it can't run 24/7, and my old SSD
for my old server doesn't have the capacity to store that much data.

That's no longer the case after August. I can't speak much about what happened
because it's not supposed to be a good thing, but in the end, I had myself a
960GB SSD. I didn't really know what to do with it, and also because the 2TB SSD
on my PC was running out of space (due to the crazy amount of pictures I've
taken since I got a new camera), I thought it would be a good idea to "offload"
some of the old-but-gold data to that SSD and free up some space (it's not a
good idea to store long-term data on SSDs, don't do that). And of course, after
a few months, I realized that's a big waste of storage capacity. I brought it
with me to Davis and only looked at it once. I almost left it in my dorm before
I came home for winter break, but something told me I couldn't leave this
behind, so I brought it home with me. And I finally decided to swap the 500GB
SSD (another SSD that I got over the summer) in my server with this 960GB SSD,
utilizing its capability to the fullest.

The plan? Migrating the movies, TV shows, and music from my PC to the server as
well.

I spun up [Jellyfin](https://jellyfin.org/) on the server (this has been the
third time I ran Jellyfin on any machine, but this time it's here to stay, I
hope). From now on, any new media I obtain will be directly on the server,
without having a copy on my PC. I'm excited to see how this will turn out,
having access to media I love without worrying about ads or any limitations.
Perhaps that's the beauty of self-hosting: everything is under your control, and
it becomes what you want it to be. This can also be a place where my friends can
request something, and I will do my best to have it on my media server, and then
they can watch it on here. It's pretty cool thinking about it that way.

![benny's media archive, powered by Jellyfin](/images/blogs/coolify-persona-5-and-homelab-server/jellyfin.png)  
_False
Memory on my Jellyfin server_

But there were a few blocks on the way: serving media via Cloudflare's proxy
would be a violation of their TOS, and serving huge movies through my Internet
would exhaust the data cap of 1200GB that Xfinity (my ISP) has. If only there
were solutions to tackle these issues...

## _Persona 5_ and... VODs

Now comes the nightly schedule for _Persona 5 Royal_. See, most of my friends
stay up late at night; I don't consider myself a night person, but staying up to
like 1-2 AM to play a game is something I can do.

That's not the case for everyone though. One of my friends would have to go to
bed at 12 at the latest every night, but we also don't want her to miss any part
of the gameplay. Another friend (who introduced me to the Persona franchise)
would sometimes talk about having me provide VODs (Video on Demand) for them to
watch later. But what would be the best way to do it? I could record using OBS
and then upload the videos somewhere, but it would take time to upload, and it
would consume my storage space. Another question was where to store these
videos. On YouTube? Google Drive? I couldn't think of an efficient solution.

Until that night, I jokingly told them about how I "might as well stream on
Twitch," because I remembered that VODs are just basically replays of live
streams. _And then it hit._ What if, I told them, what if I could self-host a
_whatever_ streaming platform and then stream from my PC to it, and have the
replays stored on it? Wouldn't it be easier that way? And it's perfectly in time
with the installation of the new SSD too.

It didn't take that long for me to find out that
[PeerTube](https://joinpeertube.org/) does exactly what I was looking for.
PeerTube is pretty much an alternative to YouTube, and the ability to self-host
and configure everything by myself is the selling point for me. Except for a few
configurations with ports, everything was pretty much straightforward. Hitting
the "Start Streaming" button in OBS brought me so much nostalgia, since I was
once a kid who loved to create videos on YouTube and of course, learned how to
run my own live streams (the amount of times I had to turn off my mic when my
parents walked in is funny looking back).

![My Persona 5 Royal gameplay on PeerTube](/images/blogs/coolify-persona-5-and-homelab-server/peertube.png)  
_A
replay of my Persona 5 Royal stream on PeerTube (I named my site "peanut")_

Definitely, having yet another platform to store videos would put even more
pressure on my drive. 960GB is huge, but it can run out quickly; for now, it's
not that big of a concern yet. The bigger fish to fry, though, was the upload
speed of my home internet, and the data cap that, if exceeded, could result in
me paying extra bucks.

## Fiber Internet and Public IP Address

Let me start this last section of the blog by telling you what my experience was
with Xfinity/Comcast: what an **evil, greedy** company and I'm mad I didn't move
on from them way sooner. The pricing is ridiculous: $84/month for 600Mbps, and
the speeds were not symmetrical in reality. The **evil** 1200GB monthly data cap
that charged me $10 per 50 GB up to $100/month is so outdated in the big 2026.
Their website is notoriously slow, being an Internet company, making everything
harder to navigate. The mobile app and the AI assistant are so useless that I
can't do much (I tried to remove an old modem from the list of equipment, and
the whole process was so confusing that I couldn't even do it at all). Looking
at all the posts on their forum, I have to say that the customer service is also
very bad, like they don't know what customers are dealing with either, and keep
telling them to either "restart a modem" or "give them a call" without actually
answering the questions.

And now I don't have to deal with them anymore (well not really, by the time I'm
writing this, I tried to call them to have my service cancelled, but they said
they couldn't do it because there's an issue with their systems and that they
couldn't make changes to accounts; bruh). I made a switch to
[Fidium](https://www.fidiumfiber.com/), a fiber Internet company that's
available in my area. I saw their ads like 1-2 years ago, but I didn't know if I
should trust them or not. But after seeing some good reviews from people living
in nearby areas, I decided to give them a try.

The whole installation process was pretty quick, mainly because my house
actually already has fiber-optic cables running around. Conveniently, there is
an Ethernet port right where my router already is (that is, my bedroom), and so
I can continue using my router. I opted-in for the 1 Gig plan, which I think is
sufficient for now (but still, it's a big number), and I was in shock when I saw
the new speeds. An upload speed that I had never seen before, which is a very
big advantage for my server. And also, there is no data cap at all! All of that
for just $30/month in the first 12 months.

Basically, with the new Internet plan, I can go wild with my server
(Internet-wise) without fearing anything.

## What's next

That has been the first 9 days of my winter break. Lots of changes have
happened, and many new things are coming. Like they say, winter break is the
time for you to tinker and do something productive, or something that you love,
while also keeping the momentum going. I think it's a pretty helpful cycle:
things I learned in my first quarter at UC Davis helped me understand what I am
doing with my server, and likewise, the new pieces of knowledge I'm picking up
will later help me when I go back to Davis, whether or not I will use it on
Expresso, or classwork, or any projects.

That being said, I've been working on my own thing this whole time. There is a
new feature that I need to work on for Expresso, and I am working through it
with my Product Manager. When everything is finalized, I will start working on
the code, and hopefully we will have it implemented before Winter quarter
starts. More updates on that soon!
