<div><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/hero.webp"><img src="assets/observatory/wide/hero.webp" width="100%" align="top" alt="OctopusZ — Browser agents and computer graphics. A coastal radio observatory beneath an eclipsed sun."></picture></div>
<div><a href="#featured-projects"><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/nav-projects.webp"><img src="assets/observatory/wide/nav-projects.webp" width="33%" align="top" alt="Featured projects"></picture></a><a href="#github-stats"><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/nav-stats.webp"><img src="assets/observatory/wide/nav-stats.webp" width="34%" align="top" alt="GitHub stats"></picture></a><a href="#contact"><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/nav-contact.webp"><img src="assets/observatory/wide/nav-contact.webp" width="33%" align="top" alt="Contact"></picture></a></div>
<div><a name="about-me" id="about-me"></a><a name="tech-stack" id="tech-stack"></a><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/intro.webp"><img src="assets/observatory/wide/intro.webp" width="100%" align="top" alt="About me: Computer science master&#x27;s student at Tongji University, 2024–present. I build browser agents that check their work and graphics systems that simulate light. Tech stack: Browser systems — C++, Chromium, Skia, CanvasKit. Graphics — Metal, Vulkan, Three.js. Agents — Python, Jev, Playwright. Applications — TypeScript, Electron."></picture></div>

<div><a name="featured-projects" id="featured-projects"></a><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/featured-heading.webp"><img src="assets/observatory/wide/featured-heading.webp" width="100%" align="top" alt="Featured Projects — Select a project for details."></picture></div>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/webchrome.webp"><img src="assets/observatory/wide/webchrome.webp" width="93%" align="top" alt="WebChrome — private project, high-performance cloud browser — project details"></picture></summary>

<p>WebChrome explores how to build a <strong>high-performance cloud browser</strong> for people and agents. The client draws a live page locally, and agents can observe and operate the remote browser through an SDK.</p>
<ul>
  <li>Run pages in cloud-hosted Chromium.</li>
  <li>Stream Skia drawing commands and reuse graphics resources for client-side rendering.</li>
  <li>Observe page state and send interactions through the browser SDK.</li>
</ul>

</details>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/ledgerask.webp"><img src="assets/observatory/wide/ledgerask.webp" width="93%" align="top" alt="LedgerAsk · AaaS — project details"></picture></summary>

<p>Reconciling invoices against contracts gets tedious when one line item spans multiple records. LedgerAsk helps teams work through those matches without losing track of exceptions.</p>
<ul>
  <li>Propose many-to-many allocations between contract and invoice line items.</li>
  <li>Turn unmatched lines into follow-up tasks.</li>
  <li>Check proposed allocations against the source documents before confirming the Feishu write-back.</li>
</ul>
<p><a href="https://agent.1000flow.com/">Project site</a> · <a href="assets/ledgerask-aaas-demo.webp">Full-size project image</a> · <a href="https://agent.1000flow.com/demo?task=9be608fc-6d79-4640-a3d4-e812eb3767e0&amp;view=chat">Live demo</a></p>

</details>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/scene-renderer.webp"><img src="assets/observatory/wide/scene-renderer.webp" width="93%" align="top" alt="Scene Renderer — project details"></picture></summary>

<p>Scene Renderer began as a graphics course project at Tongji University and grew into a C++17 testbed for comparing real-time techniques with offline path tracing on the same scenes.</p>
<ul>
  <li>Native Metal and Vulkan backends behind a shared rendering interface.</li>
  <li>Real-time lighting, procedural landscapes and water, and GPU-driven geometry LOD.</li>
  <li>Offline CPU and GPU path tracing for effects such as fur, participating media, and caustics.</li>
</ul>
<p><a href="https://github.com/SleepinWei/Scene-Renderer">Repository</a> · <a href="assets/scene-renderer-cover-v3.jpg">Full-size project image</a> · <a href="https://github.com/SleepinWei/Scene-Renderer/blob/main/docs/rendering-gallery.md">Rendering gallery</a> · <a href="assets/scene-renderer-cover-v3.sources.md">Image credits</a></p>

</details>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/wechatbot.webp"><img src="assets/observatory/wide/wechatbot.webp" width="93%" align="top" alt="WeChatBot — project details"></picture></summary>

<p>Financial documents shared as WeChat photos are easy to lose in chat history and tedious to transcribe. WeChatBot turns those photos into a local inbox for bookkeeping and review.</p>
<ul>
  <li>Collect document photos from monitored WeChat groups.</li>
  <li>Extract fields such as document numbers, dates, and amounts with OCR.</li>
  <li>Filter by document type and check extracted fields alongside the source image.</li>
</ul>
<p><a href="assets/wechatbot-inbox.webp">Full-size demo image</a></p>

</details>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/our-where.webp"><img src="assets/observatory/wide/our-where.webp" width="93%" align="top" alt="Our Where — project details"></picture></summary>

<p>After a trip, the photos often stay scattered across everyone's camera rolls. Our Where gives friends one map for revisiting the places they went and seeing what each person captured.</p>
<ul>
  <li>Import photos into a private space shared with permitted members.</li>
  <li>Explore clustered map pins, browse the photo roll, or filter the map by member.</li>
  <li>Hide photos or reduce location precision on the current device.</li>
</ul>
<p><a href="https://memorybridge-photo-map-zhuyunwei123456-8595.vercel.app/">Project site</a> · <a href="assets/our-where-preview.jpg">Full-size project image</a> · <a href="https://testflight.apple.com/join/T3RZgGg7">iOS beta</a> · <a href="https://github.com/SleepinWei/our-where-releases/releases/latest">Android beta</a></p>

</details>

<div><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/hackathon-heading.webp"><img src="assets/observatory/wide/hackathon-heading.webp" width="100%" align="top" alt="Hackathon projects"></picture></div>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/jev-longseq.webp"><img src="assets/observatory/wide/jev-longseq.webp" width="93%" align="top" alt="Jev LongSeq — project details"></picture></summary>

<p>A multi-step browser task can look complete even when a form submission failed or changed the wrong record. Jev LongSeq explores how an agent can track its progress and verify what actually changed.</p>
<ul>
  <li>Use an LLM for guidance at key stages while Jev handles successive browser actions.</li>
  <li>Verify saved changes by reading them back in tasks with explicit success conditions.</li>
  <li>Inspect live browser state and replay actions and decisions in Trace Studio.</li>
</ul>
<p><a href="https://github.com/SleepinWei/Jev-LongSeq">Repository</a> · <a href="assets/jev-longseq-trace.webp">Full-size project image</a></p>

</details>

<details>
<summary><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/valleytown.webp"><img src="assets/observatory/wide/valleytown.webp" width="93%" align="top" alt="ValleyTown — project details"></picture></summary>

<p>ValleyTown uses <strong>Jev</strong> to explore how stories emerge in an HD-2D town when residents remember their encounters and act on those memories.</p>
<ul>
  <li>In model mode, Jev selects residents' next actions and conversational intents from options generated by the simulation.</li>
  <li>Meet 24 residents with private memories and evolving relationships through conversations, gifts, and invitations.</li>
  <li>Inspect Jev's choices in the Decision Lab and trace residents' stories back to recorded events.</li>
</ul>
<p><a href="https://sleepinwei.github.io/ValleyTown/">Visit ValleyTown</a> · <a href="https://raw.githubusercontent.com/SleepinWei/ValleyTown/main/docs/images/shared-viewer.png">Full-size project image</a> · <a href="https://github.com/SleepinWei/ValleyTown">Repository</a></p>

</details>

<div><a name="github-stats" id="github-stats"></a><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/stats-label.webp"><img src="assets/observatory/wide/stats-label.webp" width="100%" align="top" alt="GitHub Stats"></picture></div>
<div><a href="https://github.com/SleepinWei?tab=repositories"><img width="39%" align="top" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fusers%2FSleepinWei&amp;query=%24.public_repos&amp;label=Public%20repos&amp;style=for-the-badge&amp;labelColor=EEE2C5&amp;color=24564E" alt="Public repositories" /></a><a href="https://github.com/SleepinWei?tab=repositories&amp;sort=stargazers"><img width="26%" align="top" src="https://img.shields.io/github/stars/SleepinWei?affiliations=OWNER&amp;style=for-the-badge&amp;label=Stars&amp;labelColor=EEE2C5&amp;color=24564E" alt="Stars on my public repositories" /></a><a href="https://github.com/SleepinWei?tab=followers"><img width="35%" align="top" src="https://img.shields.io/github/followers/SleepinWei?style=for-the-badge&amp;label=Followers&amp;labelColor=EEE2C5&amp;color=24564E" alt="GitHub followers" /></a></div>
<div><a name="contact" id="contact"></a><a href="https://github.com/SleepinWei/SleepinWei/issues"><picture><source media="(max-width: 590px), (min-width: 768px) and (max-width: 1000px)" srcset="assets/observatory/phone/contact.webp"><img src="assets/observatory/wide/contact.webp" width="100%" align="top" alt="Contact OctopusZ. Open a public GitHub issue for project questions or collaboration."></picture></a></div>

<details>
<summary>About Me and Tech Stack as text</summary>

<p><strong>OctopusZ · About Me</strong></p>

I'm a computer science master's student at **Tongji University** (2024–present). I build browser agents that check their work and graphics systems that simulate how light moves through a scene.

<p><strong>Tech Stack</strong></p>

| Area | Tools I use |
| --- | --- |
| Browser systems | `C++` · `Chromium` · `Skia` · `CanvasKit` |
| Graphics | `Metal` · `Vulkan` · `Three.js` |
| Agents | `Python` · `Jev` · `Playwright` |
| Applications | `TypeScript` · `Electron` |

</details>

<!--START_SECTION:waka-->
<!--END_SECTION:waka-->
