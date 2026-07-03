# PRD — Interactive Personal Portfolio Website

**Project:** Dimas Setiaji Personal Portfolio  
**Version:** 1.1 — Content + Interaction Integrated  
**Format:** Scroll-story interactive portfolio  
**Primary Role Positioning:** Full-stack engineer by work, product builder by instinct.  
**Tone:** Calm, sharp, slightly personal, product-minded, not too formal, not too joking.

---

## 1. Product Vision

Build a personal portfolio website that feels like an interactive digital story, not a static online CV.

The website should communicate three things quickly:

1. Dimas is a capable full-stack engineer.
2. Dimas thinks like a product builder, not just an implementer.
3. Dimas cares about useful systems, clean execution, and small details.

The portfolio should feel minimal at first, then gradually reveal more information through interaction.

**Core experience principle:**

> Less reading. More discovering.

The user should not be forced to read long blocks of text. Instead, they should scroll through short, strong copy and explore details through hover, click, reveal, modal, tooltip, logo stack, and animated UI elements.

---

## 2. Target Audience

### Primary

- Recruiters
- Hiring managers
- Startup founders
- Product teams
- Engineering teams
- Freelance / collaboration prospects

### Secondary

- Other developers
- Creative builders
- AI/product communities
- People interested in Dimas’ experiments and side projects

---

## 3. Brand Positioning

### Main identity

> **Dimas Setiaji**  
> full-stack engineer by work, product builder by instinct.

### Supporting tagline

> Building useful web products from backend logic to small interface details.

### Personality

- Calm
- Sharp
- Thoughtful
- Product-minded
- Slightly personal
- Minimal but not cold
- Interactive but not gimmicky

### Avoid

- Too much corporate language
- Too much developer jargon
- Too many jokes
- Too much text
- Too many animations at once
- Looking like a generic developer template

---

## 4. Design Direction

### Visual references

The website should follow the feel of a clean scroll-story portfolio with:

- Large typography
- White space
- Minimal layout
- Interactive highlighted words
- Avatar/illustration as a personal anchor
- Small playful UI details
- Smooth transitions
- Content revealed progressively

### Visual style keywords

- Minimal editorial
- Calm tech
- Soft motion
- White/neutral background
- Personal but polished
- Premium but lightweight

### Color palette

```txt
Background: #FAFAF8
Primary text: #111111
Secondary text: #6F6F6F
Muted line: #E5E2DC
Accent: Soft gray / warm neutral
```

### Typography

Recommended:

- Heading: Geist, Neue Montreal, or similar modern grotesk
- Body: Inter, Geist Sans, or similar readable sans-serif
- Signature: handwritten-style font or SVG signature

---

## 5. Technical Stack

### Core

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui

### Animation

- GSAP for scroll animation and timeline control
- Lenis for smooth scroll
- Framer Motion / Motion for micro-interactions
- SplitType for text reveal

### SVG / Avatar

- SVG avatar
- GSAP timeline animation
- SVG path animation
- Optional: Lottie if avatar complexity requires it

### Audio

- Howler.js
- User consent required before audio plays

### Effects

- Canvas API for click background ripple
- CSS custom cursor
- Optional lightweight WebGL only if performance remains stable

### Analytics

- Umami or Plausible

---

## 6. Global Interaction System

### 6.1 Custom Cursor

The website uses a custom cursor.

Default cursor:

- Small filled dot
- Outer ring
- Smooth follow delay

Hover states:

| Target | Cursor Behavior |
|---|---|
| Link | Outer ring expands |
| Button | Cursor becomes capsule |
| Clickable highlighted word | Cursor shows small label: `Open`, `View`, or `Reveal` |
| Product card | Cursor label: `View product` |
| Company logo | Cursor label: `View role` |
| Music | Cursor label: `Play` |

### 6.2 Background Click Animation

When the user clicks on empty background area:

- Soft ripple appears
- Or subtle ink/liquid spread
- Duration: 400–600ms
- Must be very subtle
- No distracting colors

### 6.3 Sound System

Sound must never autoplay.

On loading or first visit, ask user:

```txt
Sound On
Silent Mode
```

If Sound On:

- Soft click sound on buttons
- Tiny hover tick for interactive words
- Soft whoosh on section milestone
- Relaxing ambient loop optional
- Music section can reveal a mini player

If Silent Mode:

- No sound effects
- User can toggle sound later from small icon

### 6.4 Interaction Rule

Every interaction must either:

1. Reveal content,
2. Support storytelling,
3. Show personality,
4. Or clarify technical capability.

No interaction should exist only because it looks cool.

---

## 7. Loading Experience

### Goal

Make users feel like they are entering Dimas’ digital space.

### Loading flow

1. White/off-white background
2. Custom cursor appears first
3. Text sequence appears:

```txt
Initializing workspace...
Loading components...
Preparing story...
Almost ready...
```

4. User chooses:

```txt
Sound On / Silent Mode
```

5. Avatar SVG begins drawing using stroke animation
6. Avatar blinks or waves
7. Main website fades in

### Loading content

Primary loading text:

> Preparing something useful.

Alternate microcopy:

> Loading the small details.

> Drawing the interface.

> Warming up the workspace.

### Requirement

Loading should not feel fake. It should actually wait for critical assets:

- Avatar SVG
- Initial font files
- Above-the-fold animation assets
- Audio consent state

---

## 8. Site Structure

Recommended section order:

1. Loading
2. Hero
3. Manifesto
4. Story Snapshot
5. Teams / Experience
6. Products / Experiments
7. Skills
8. Working Principle
9. Current Status
10. Contact
11. Footer

The page should feel like one continuous story, not isolated sections.

---

# 9. Section Requirements + Final Copywriting

---

## 9.1 Hero Section

### Purpose

Introduce Dimas clearly within 5 seconds.

### Visual layout

Screen should be clean.

Elements:

- Horizontal navbar at top-left
- SVG avatar centered or slightly right
- Name
- Main identity tagline
- Supporting tagline
- CTA buttons
- Location flag
- Optional availability chip

### Navbar

Position: top-left, horizontal.

```txt
Home
Work
Story
Contact
```

Hover:

- Underline grows left-to-right
- Text opacity changes slightly

### Surface copy

```txt
Dimas Setiaji

full-stack engineer by work,
product builder by instinct.

Building useful web products from backend logic to small interface details.
```

### CTA buttons

```txt
Copy email
Resume
```

Optional:

```txt
GitHub
LinkedIn
```

### Location

Do not write long location text. Use:

```txt
🇮🇩 Indonesia
```

Hover tooltip:

```txt
Based in Indonesia · open to remote collaboration
```

### Avatar interaction

Avatar must be SVG and animatable.

Idle animation:

- Blink
- Gentle breathing
- Slight head movement
- Small clothing/hair movement

Pointer interaction:

- Eyes follow cursor
- If cursor gets close, avatar reacts subtly
- On click, avatar waves or smiles

Optional idle behavior after 60 seconds:

- Avatar stretches
- Looks at watch
- Drinks coffee
- Looks sleepy

---

## 9.2 Manifesto Section

### Purpose

Explain how Dimas thinks about building software without sounding like a CV.

### Surface copy — final

```txt
I build where ideas start getting real.

Not just as screens, but as flows, data, logic, and decisions that need to hold together.

I like the part of software that quietly does the work:
the admin panels, APIs, dashboards, databases, and small details people depend on every day.

My work is about making complexity feel usable,
without pretending it was ever simple.

Not everything needs to be loud.
Some software just needs to work well, every day.
```

### Copy behavior

- Use large typography
- Break text into scroll beats
- Do not show all lines at once if it feels too dense
- Each paragraph should animate in gently as user scrolls

### Highlight words and interactions

| Highlight | Trigger | Interaction | Revealed Content |
|---|---|---|---|
| ideas start getting real | Hover | Soft underline + small sketch card | `From rough idea → usable product` |
| screens | Hover | Mini UI card preview | Tiny interface wireframe appears |
| flows | Hover | Animated line path | Small flow diagram appears |
| data | Hover | Database icon pulse | Tooltip: `The structure behind the experience.` |
| logic | Hover | Tiny code snippet flash | Visual-only, no long code |
| admin panels | Hover | Small dashboard preview | Shows fake admin UI thumbnail |
| APIs | Hover | Node connection animation | UI → API → Database |
| dashboards | Hover | Tiny chart preview | Visual-only |
| databases | Hover | Stacked cylinder icon | Tooltip: `Where product memory lives.` |
| complexity | Hover | Icon + tooltip | `The logic, edge cases, and system details users rarely see but always feel.` |
| usable | Hover | Boxed underline emphasis | Visual-only |
| every day | Hover | Calendar/check pulse | Visual-only |

### Notes

This section should not copy the reference site’s exact word flow. It should feel specific to Dimas’ work: admin panels, APIs, dashboards, databases, flows, logic, and useful systems.

---

## 9.3 Story Snapshot Section

### Purpose

Give personal context without long biography.

### Surface copy

```txt
Right now, I work as a software engineer while building product ideas from the ground up.

Most of my work sits between engineering and product thinking:
interfaces, backend logic, databases, APIs, and the small decisions that make software feel simple.

I started by building practical web systems.
I still enjoy the same kind of work:
turning messy requirements into something clear, functional, and worth keeping.
```

### Interaction highlights

| Highlight | Trigger | Interaction | Revealed Content |
|---|---|---|---|
| software engineer | Hover | Role chip | `Full-stack software development` |
| product ideas | Click | Opens product shelf section | Scrolls or expands Products |
| engineering | Hover | Mini stack diagram | `Frontend · Backend · Database · Deploy` |
| product thinking | Hover | Product note card | `Problem → Flow → Feedback → Iteration` |
| backend logic | Hover | System diagram | `Request → Service → Database` |
| APIs | Hover | Animated connection line | UI to backend |
| messy requirements | Hover | Scrambled text becomes ordered | Visual metaphor |
| worth keeping | Hover | Soft bookmark icon | Visual-only |

### Visual support

Add floating cards that appear beside the text:

- `Interface`
- `API`
- `Database`
- `Deploy`
- `Feedback`

Cards should move subtly on scroll.

---

## 9.4 Teams / Experience Section

### Purpose

Show credibility without writing a long experience list.

### Surface copy

```txt
I’ve worked with teams across travel tech, internal tools, cooperative systems, and early-stage products.
```

### Main component

Company logo stack / orbit.

Do not write all companies directly in the main copy. Let users explore them by hovering/clicking logos.

### Company data

#### Sport Travel Technologies Pte Ltd.

```txt
Role: Software Engineer
Period: 2023 — Present
Type: Work
Short description: Building and maintaining software for travel-related digital products.
Tags: Full-stack · Product features · Maintenance · Remote team
```

#### PT. Loopeer Graha Utama

```txt
Role: Web Developer
Period: 2019 — 2021
Type: Work
Short description: Built, maintained, and customized cooperative systems and company products based on client needs.
Tags: Web system · Client requests · Maintenance · Cooperative platform
```

#### PT. Arwana Sakti Mandiri

```txt
Role: Web Developer
Period: 2019
Type: Work
Short description: Developed an office administration system to support internal company operations.
Tags: Internal system · PHP · MySQL · Office workflow
```

#### Institut Seni Budaya Indonesia Bandung

```txt
Role: Web Developer Intern
Period: 2018
Type: Internship
Short description: Built a cooperative web system using PHP, CodeIgniter, and MySQL.
Tags: Internship · CodeIgniter · MySQL · Cooperative system
```

### Interaction

| Element | Trigger | Behavior |
|---|---|---|
| Company logo | Hover | Tooltip with company name |
| Company logo | Click | Updates company detail card |
| Detail card | Enter animation | Slides/fades from right |
| Tech tags | Hover | Tiny explanation tooltip |

### Detail card layout

```txt
[Company Logo]
Company Name
Role · Period

Short description

Tags
```

### Optional interaction

A small timeline line can move as different company logos are clicked.

---

## 9.5 Products / Experiments Section

### Purpose

Show Dimas as a product builder, not only a hired engineer.

### Surface copy

```txt
Some things are client work.
Some are products in progress.
Some are experiments that got too interesting to ignore.
```

### Main component

Interactive product shelf.

Products appear as small icons/cards. Clicking a product opens a detail panel.

### Product data

#### Coptera Career

```txt
Type: Product / Venture
Role: Co-Founder / Product Builder
Status: In progress
Short description: An AI-powered career platform for CV analysis, interview practice, and job discovery.
Focus: Product direction · Full-stack development · AI features · User flow
```

#### Tinilink

```txt
Type: Product Experiment
Role: Product Builder
Status: Experiment
Short description: A bio-link and social scheduling concept for creators, marketers, and online projects.
Focus: Creator tools · Scheduling · Link management · UI flow
```

#### Orbit

```txt
Type: Personal Productivity OS
Role: Product Builder
Status: Experiment
Short description: A personal productivity system concept for organizing tasks, ideas, notes, and workflows.
Focus: Productivity · Personal OS · Dashboard · Workflow design
```

#### umotion

```txt
Type: Video Generation Experiment
Role: Product Builder
Status: Experiment
Short description: A Remotion-based video generation concept for automated and template-based video output.
Focus: Video generation · Automation · Templates · Creative tools
```

#### Roundtables

```txt
Type: Multi-AI Chat Experiment
Role: Product Builder
Status: Experiment
Short description: A multi-AI discussion interface where different models can respond, compare, and collaborate in one space.
Focus: AI workflow · Multi-agent UX · Conversation design · Experimentation
```

### Interaction

| Element | Trigger | Behavior |
|---|---|---|
| Product icon | Hover | Product name tooltip |
| Product icon | Click | Product detail panel opens/updates |
| Product shelf | Scroll | Icons move subtly with parallax |
| Detail panel CTA | Click | Open link if available |

### Detail panel structure

```txt
Product Name
Type · Status

Short description

Role
Focus
Stack / Tools
Link / Case study button
```

### Note

If a product is not ready for public release, show it under `Experiments` and avoid overclaiming.

---

## 9.6 Skills Section

### Purpose

Show technical range without overwhelming users with long text.

### Surface copy

```txt
I work across the web stack — interface, backend, database, deployment, and product flow.
```

### Main component

Animated skill rail / marquee.

Skill logos appear one by one or move slowly horizontally.

Initial visible skills:

```txt
React · Next.js · TypeScript · Laravel · Node.js · Python · PHP · MySQL · PostgreSQL · Tailwind · AWS · Vercel · Figma
```

### Interaction

| Element | Trigger | Behavior |
|---|---|---|
| Skill logo | Hover | Logo pauses and enlarges slightly |
| Skill logo | Click | Skill popup opens |
| View all skills button | Click | Full skills modal opens |

### Skill popup content format

```txt
Skill Name
Category
Used for: [short practical use case]
Related: [related tools]
```

### Example skill popup

```txt
Next.js
Category: Frontend / Full-stack framework
Used for: Building modern web applications, routing, server components, and product interfaces.
Related: React · TypeScript · Vercel
```

### Full skills modal

```txt
Languages
JavaScript · TypeScript · Python · PHP · SQL · HTML · CSS · Java

Frontend & Frameworks
React · Next.js · Node.js · Tailwind CSS · Laravel · Spring Boot

Databases
MySQL · PostgreSQL · MongoDB

Tools & Workflow
Git · GitHub · CI/CD · AWS · Vercel · Figma · Adobe XD

Product & Architecture
REST API · MVC · System Architecture · Agile Collaboration · UI Flow · Product Thinking
```

### Visual note

Skills should feel like a living toolkit, not a resume list.

---

## 9.7 Working Principle Section

### Purpose

Show how Dimas approaches building products.

### Surface copy

```txt
Ship the useful version first.
Then make it clearer, stronger, and worth keeping.
```

### Alternative quotes

```txt
Make it work.
Make it clear.
Make it last.
```

```txt
A good product is not just what users see.
It is also everything that quietly works behind it.
```

```txt
If it only works in the happy path,
it is not finished yet.
```

### Interaction

- Quote appears with slow text reveal
- On hover, a small `principle card` appears:

```txt
Build useful first.
Polish with intent.
Improve from real use.
```

---

## 9.8 Current Status Section

### Purpose

Show what Dimas is currently doing and make the site feel alive.

### Surface copy

```txt
Currently shipping code, shaping product ideas, and making music on the side.

Open to thoughtful software work, collaborations, and useful things worth building.
```

### Highlight interactions

| Highlight | Trigger | Interaction | Revealed Content |
|---|---|---|---|
| shipping code | Click | GitHub activity panel | Contribution graph / pinned repos |
| product ideas | Click | Opens product shelf | Scrolls to Products section or opens mini shelf |
| music | Click | Mini audio/waveform card | Song snippet / music identity card |
| collaborations | Click | Contact card opens | Email + socials |
| useful things | Hover | Soft underline | Visual-only |

### Music interaction

No autoplay.

On click `music`:

- Show mini player or waveform
- Button: Play / Pause
- Optional text:

```txt
I make music when I’m not building software.
Different medium, same obsession with flow.
```

---

## 9.9 Contact Section

### Purpose

Give a simple path to reach Dimas.

### Surface copy

```txt
Let’s build something useful.

Send an email, share the problem, or just say hello.
```

### CTA buttons

```txt
Copy email
Send email
Resume
LinkedIn
GitHub
```

### Interaction

| Button | Behavior |
|---|---|
| Copy email | Copies email and shows `Copied` state |
| Send email | Opens mailto link |
| Resume | Opens/downloads resume |
| LinkedIn | Opens profile |
| GitHub | Opens profile |

### Copy email states

Default:

```txt
Copy email
```

After click:

```txt
Copied — talk soon
```

Error:

```txt
Couldn’t copy. Try again.
```

---

## 9.10 Footer

### Surface copy

```txt
Get in touch — for full-stack work, product ideas, useful tools, or thoughtful experiments.
```

### Footer links

```txt
Home · Work · Story · Contact
```

### Signature

```txt
Dimas
```

Prefer using handwritten SVG signature.

### Copyright

```txt
© 2026 · still building, still learning, still shipping.
```

Alternative:

```txt
© 2026 · built by Dimas Setiaji.
```

---

# 10. Final Highlight Interaction Map

This map replaces the previous reference-based highlight words. These are based on Dimas’ final copy and portfolio data.

| Section | Highlight | Trigger | Interaction | Content Revealed |
|---|---|---|---|---|
| Hero | full-stack engineer | Hover | Role chip | `Frontend · Backend · Database · Deploy` |
| Hero | product builder | Hover | Product chip | `Ideas → Products → Iteration` |
| Hero | 🇮🇩 Indonesia | Hover | Tooltip | `Based in Indonesia · open to remote collaboration` |
| Manifesto | ideas start getting real | Hover | Soft underline + sketch card | `From rough idea → usable product` |
| Manifesto | screens | Hover | Mini UI preview | Interface thumbnail |
| Manifesto | flows | Hover | Animated flow line | Product flow visual |
| Manifesto | data | Hover | Database pulse | `The structure behind the experience.` |
| Manifesto | logic | Hover | Tiny code flash | Visual-only |
| Manifesto | admin panels | Hover | Dashboard preview | Internal tool thumbnail |
| Manifesto | APIs | Hover | Node connection | UI → API → Database |
| Manifesto | dashboards | Hover | Tiny chart | Visual-only |
| Manifesto | databases | Hover | DB icon | `Where product memory lives.` |
| Manifesto | complexity | Hover | Tooltip | `The details users rarely see but always feel.` |
| Manifesto | usable | Hover | Boxed underline | Visual-only |
| Manifesto | every day | Hover | Calendar/check pulse | Visual-only |
| Story | product ideas | Click | Product shelf | Opens Products section |
| Story | engineering | Hover | Stack diagram | Frontend · Backend · DB · Deploy |
| Story | product thinking | Hover | Note card | Problem → Flow → Feedback → Iteration |
| Story | messy requirements | Hover | Text reorder effect | Chaos → clarity |
| Teams | teams across | Hover | Logo stack preview | Company logos appear |
| Teams | company logo | Click | Detail card | Role, period, description, tags |
| Products | product icon | Click | Detail panel | Product data |
| Skills | skill logo | Click | Skill popup | Category + use case |
| Skills | View all skills | Click | Modal | Full skill categories |
| Principle | useful version | Hover | Principle card | Build useful first |
| Current | shipping code | Click | GitHub panel | Graph / pinned repos |
| Current | product ideas | Click | Product mini shelf | Product list |
| Current | music | Click | Audio card | Waveform / music note |
| Current | collaborations | Click | Contact card | Email + socials |
| Contact | Copy email | Click | Copy state | `Copied — talk soon` |

---

# 11. Component Requirements

## 11.1 Avatar Component

### Name

`AnimatedAvatar`

### Requirements

- Accept SVG parts as separate groups/layers
- Animate idle state
- Track cursor position
- Support click interaction
- Support reduced-motion fallback

### Props

```ts
type AnimatedAvatarProps = {
  mood?: 'neutral' | 'happy' | 'focused' | 'sleepy'
  followCursor?: boolean
  soundEnabled?: boolean
}
```

---

## 11.2 Highlight Word Component

### Name

`InteractiveHighlight`

### Requirements

Reusable component for all highlighted words.

### Props

```ts
type InteractiveHighlightProps = {
  children: React.ReactNode
  type:
    | 'underline'
    | 'tooltip'
    | 'preview'
    | 'diagram'
    | 'product-shelf'
    | 'company-stack'
    | 'audio-card'
    | 'github-panel'
  trigger?: 'hover' | 'click'
  content?: React.ReactNode
  cursorLabel?: string
}
```

---

## 11.3 Company Logo Stack

### Name

`CompanyStack`

### Requirements

- Displays company logos as stacked bubbles/chips
- Hover reveals tooltip
- Click updates detail card
- Accessible keyboard navigation

### Data shape

```ts
type Company = {
  id: string
  name: string
  logo: string
  role: string
  period: string
  type: 'Work' | 'Internship'
  description: string
  tags: string[]
}
```

---

## 11.4 Product Shelf

### Name

`ProductShelf`

### Requirements

- Displays product icons/cards
- Click opens detail panel
- Can be reused in Products section and Current section

### Data shape

```ts
type Product = {
  id: string
  name: string
  type: string
  role: string
  status: 'Live' | 'In progress' | 'Experiment' | 'Paused'
  description: string
  focus: string[]
  stack?: string[]
  link?: string
}
```

---

## 11.5 Skill Rail

### Name

`SkillRail`

### Requirements

- Animated horizontal marquee
- Can pause on hover
- Skill logo clickable
- Opens popup
- Has `View all skills` button

### Data shape

```ts
type Skill = {
  id: string
  name: string
  category: 'Language' | 'Framework' | 'Database' | 'Tool' | 'Architecture'
  icon: string
  usedFor: string
  related: string[]
}
```

---

## 11.6 Audio Consent + Sound Controller

### Name

`SoundController`

### Requirements

- Ask consent during loading
- Save preference in localStorage
- Provide mute/unmute toggle
- No autoplay without consent
- Use Howler.js

### Sound types

```txt
hover-soft
button-click
section-whoosh
avatar-hello
ambient-loop
music-snippet
```

---

## 11.7 Custom Cursor

### Name

`CustomCursor`

### Requirements

- Smooth follow
- Cursor states by hovered element
- Reduced-motion fallback
- Disable on touch devices

### Cursor states

```txt
default
link
button
open
view
play
copy
```

---

# 12. Accessibility Requirements

- All interactions must work without sound.
- Audio must require user consent.
- Website must support reduced motion.
- Interactive words must be keyboard accessible.
- Tooltips must not contain critical-only information.
- Contrast must meet accessibility standards.
- Custom cursor must not break normal pointer behavior.
- All click interactions need visible focus states.
- Modals must trap focus and close with Escape.

---

# 13. Performance Requirements

Target:

- Lighthouse Performance: 90+
- Accessibility: 95+
- First Contentful Paint: under 2s on good connection
- Avoid heavy 3D unless necessary
- Lazy load below-the-fold assets
- Audio loaded only after consent
- Compress SVG and images
- Avoid unnecessary client components

---

# 14. Responsive Requirements

### Desktop

Primary experience.

- Full animations
- Custom cursor enabled
- Hover interactions enabled
- Logo stack and product shelf interactive

### Tablet

- Reduce spacing
- Convert hover interactions into tap interactions
- Keep section rhythm

### Mobile

- No custom cursor
- Hover interactions become tap interactions
- Skill rail still works
- Company stack becomes horizontal scroll
- Product shelf becomes cards carousel
- Text must remain short

---

# 15. Easter Eggs

Optional but recommended.

## 15.1 Developer Mode

Shortcut:

```txt
Ctrl + Shift + D
```

Shows overlay:

- Tech stack
- Current route
- FPS
- Build version
- Lighthouse link / score placeholder

## 15.2 Keyboard Shortcuts

```txt
G → GitHub
R → Resume
M → Music
P → Products
S → Toggle sound
/ → Search or command menu
```

## 15.3 Idle Avatar

After 60 seconds idle:

- Avatar looks around
- Drinks coffee
- Stretches
- Writes something

## 15.4 Theme Mood Toggle

Optional:

```txt
Morning
Golden Hour
Night
```

Changes:

- Background tone
- Avatar lighting
- Ambient sound
- Small visual details

---

# 16. MVP Scope

## Must-have

- Loading experience with sound consent
- Clean hero with animated SVG avatar
- Horizontal top-left navbar
- Custom cursor
- Manifesto section with interactive highlights
- Company logo stack with clickable detail card
- Product shelf with detail panel
- Skill rail with popup + full skill modal
- Working principle quote
- Current section with GitHub/music/product interactions
- Contact section with copy email
- Background click animation
- Responsive mobile adaptation

## Nice-to-have

- Developer mode
- Keyboard shortcuts
- Theme mood toggle
- Idle avatar behavior
- Audio ambience
- Music waveform
- Advanced canvas effects

---

# 17. Content Source of Truth

This website content should be based on:

- Dimas’ current CV
- Dimas’ older CV
- Dimas’ current positioning as Software Engineer + Co-Founder / Product Builder
- Work experience across Sport Travel Technologies, Loopeer, Arwana Sakti Mandiri, and ISBI Bandung
- Technical skills across full-stack development, UI, backend, database, deployment, and product architecture
- Personal creative side through music
- Product experiments such as Coptera Career, Tinilink, Orbit, umotion, and Roundtables if ready to be shown publicly

---

# 18. Final Surface Copy Summary

This is the final short version visible on the page.

## Hero

```txt
Dimas Setiaji

full-stack engineer by work,
product builder by instinct.

Building useful web products from backend logic to small interface details.
```

## Manifesto

```txt
I build where ideas start getting real.

Not just as screens, but as flows, data, logic, and decisions that need to hold together.

I like the part of software that quietly does the work:
the admin panels, APIs, dashboards, databases, and small details people depend on every day.

My work is about making complexity feel usable,
without pretending it was ever simple.

Not everything needs to be loud.
Some software just needs to work well, every day.
```

## Story

```txt
Right now, I work as a software engineer while building product ideas from the ground up.

Most of my work sits between engineering and product thinking:
interfaces, backend logic, databases, APIs, and the small decisions that make software feel simple.

I started by building practical web systems.
I still enjoy the same kind of work:
turning messy requirements into something clear, functional, and worth keeping.
```

## Teams

```txt
I’ve worked with teams across travel tech, internal tools, cooperative systems, and early-stage products.
```

## Products

```txt
Some things are client work.
Some are products in progress.
Some are experiments that got too interesting to ignore.
```

## Skills

```txt
I work across the web stack — interface, backend, database, deployment, and product flow.
```

## Principle

```txt
Ship the useful version first.
Then make it clearer, stronger, and worth keeping.
```

## Current

```txt
Currently shipping code, shaping product ideas, and making music on the side.

Open to thoughtful software work, collaborations, and useful things worth building.
```

## Contact

```txt
Let’s build something useful.

Send an email, share the problem, or just say hello.
```

## Footer

```txt
Get in touch — for full-stack work, product ideas, useful tools, or thoughtful experiments.

© 2026 · still building, still learning, still shipping.
```

---

# 19. Development Principle

During implementation, always ask:

> Can this be shorter on the surface and richer on interaction?

If yes, reduce visible text and move details into:

- tooltip
- hover card
- modal
- click reveal
- logo stack
- product panel
- animated visual

The final site should feel like a calm personal world that slowly reveals Dimas’ work, skills, and personality through interaction.
