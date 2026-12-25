---
title: While the agent runs
summary: I believe in finishing one thing first. But instead of watching the agent spin and burn tokens, I tend to default to another task.
date: 2026-12-25
picture:
  src: ./images/while-the-agent-runs-picture.jpg
  alt: 'Ink drawing of a giant wooden ring machine hung with glowing blue lamps, with a brass horn on top blaring at nobody. Inside, one person sits bent over a page while another, on a ladder, lunges for a blue light.'
---

I believe in finishing one thing first. But instead of watching the agent spin and burn tokens, I tend to default to another task. I don't feel like just waiting and watching the paint dry. And I want to be useful during that agentic run.

Finishing one thing first was a hard-earned lesson, from agile and lean, from my own experiences and my team's. We'd be [working on everything and finishing very little](/writing/stop-starting-start-finishing). Too many spinning plates. And Little's law ruled supreme: start more without finishing faster, and everything takes longer.

And still, I look for my other sessions that are open and pinned, to see what's next. In a way I'm looking at my backlog, which seems to always be growing as I add stuff to it.

I've tried using the `say` command to alert me when an agent is done. It felt like a nice idea, until it started to speak up during my team calls at the most inappropriate moment.

I'm conditioned to look at alerts, notices, blue dots, and that may not be healthy, because it means that I'm context switching a lot. AI makes it easier to context switch, which might mean that even though I'm running multiple sessions and agents in parallel, I'm never going deep in the zone.

![Ink drawing of a giant wooden ring machine hung with glowing blue lamps, with a brass horn on top blaring at nobody. Inside, one person sits bent over a page while another, on a ladder, lunges for a blue light.](./images/while-the-agent-runs-picture.jpg)

In the past, I would know I was in the zone when a few hours had passed and I didn't even realize time had flown by. Actually, I had to put on a Pomodoro to remind me to take breaks. And the same with mob programming or ensemble work: if we were not disciplined, two or three hours would fly by, because we were having fun. And mob timers and Pomodoro had to be enforced.

These days, I don't even remember the last time I was on a task for hours. And maybe that's OK.

We have so much more power at our disposal now. The "bitter lesson" comes to mind. It's [Rich Sutton's](http://www.incompleteideas.net/IncIdeas/BitterLesson.html), and I know about it from reading Ethan Mollick's book [*Co-Existence*](https://www.oneusefulthing.org/p/co-existence-and-the-end-of-co-intelligence): methods that rely on more computing power keep beating the ones we build from our own know-how. We thought the AI models were not good at something earlier this year and now they are.

I still want to continue to learn and evolve, and, bigger picture, contribute to society. But do I really need to mourn a slide rule because a calculator does it better?

A skeptical senior engineer might tell me that this is wrong. Saying "wrong" comes cheap in our industry. And it could be well earned, from years of experience. Diverse experiences are good when they create good tension in the system, and options. They're not good when they are overly biased.

Going deep is how we caught bad code, they might say. This 100% has happened in older code I've worked in, and it shows.

An agent was migrating a feature from an older system to a new one. We thought the existing code base was a solid spec, and we had come to trust the analysis skill we built. The planning and implementation went smoothly. However, it ended up building things that we didn't even want migrated, because the agents want to be thorough and do everything all at once. It amplified many of the poor patterns that already existed in the code base, things we had ignored. And what it delivered was just a lot of duplication and code that needed to be fixed in review. And more cycles of iteration afterward.

Good thing is that we made it do smaller commits. As it was churning and running through tasks, we noticed certain modules that raised an eyebrow. Lessons were learned. Yes, existing code could be a decent spec, but stay skeptical, as your agent will amplify whatever is already in there, good patterns and bad patterns.

My thoughts are that fundamentals of good software and business architecture are still needed, especially at scale. Do I need to worry about syntax that much? Maybe not.

I don't need to go deep on everything anymore. Where I still need to go deep is good software design and architecture, and adding better deterministic checks. And every time the system goes bump in the night, I make sure to take that opportunity to improve, and automate it into a system if possible.

But the work piles up in review, and it feels overwhelming. Some changes are trivial. Other times there are a lot of simple changes but lots of files, and my eyes glaze over. Other times, it is a complex change, and trusting my existing tests gives me confidence.

Over time, our trust in the agentic system grows. But a nose for code smells that only comes from experience is still valuable.

On my team, it's normal for things to be spinning in the background. And they've been good about breaking up into smaller teams of two with an agent running. Works great when the tasks are not sequential. But I would ask them: what moves them toward the goal or objective, to deliver a valuable increment?

And me? When work is already waiting for my review, what would make me hold off on starting another agent? Nothing, I start it anyway.

Do I still believe in finishing one thing first? Yes, and I'm not living up to it.

Let's not assume all the old rules are still applicable. And let's not throw away all the rules that are still true and useful.

I want readers to try challenging their assumptions, but first list out the things that they know for sure (for example, the need for humans), and the things they wonder about (for example, where humans are needed). That way it helps frame their own experiments.

The two lists are something I learned in person from Dr. Glenda Eoyang, while collaborating with her. They're a good way into [Adaptive Action](https://www.hsdglobalservices.org/resources/adaptive-action.html): What? So what? Now what?

Here are mine. What I know for sure: an agent will amplify whatever is already in there, good patterns and bad patterns. What I wonder about: if a nose for code smells only comes from experience, where will the next engineers get theirs?

What do you do while the agent runs? I'd like to compare notes.
