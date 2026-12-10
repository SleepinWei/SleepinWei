<p>
  <img src="assets/gallery/retro-terminal-hero.webp" width="100%" alt="SleepinWei — Browser agents and computer graphics. A cream retro terminal shows a wireframe landscape beneath an orange ringed planet." />
</p>

<p align="center"><a href="#featured-projects">Featured projects</a> · <a href="#github-stats">GitHub stats</a> · <a href="#contact">Contact</a></p>

<h2><img src="assets/gallery/terminal-prompt.png" width="35" height="20" alt="" />About Me</h2>

I'm a computer science master's student at **Tongji University** (2024–present). I build browser agents that check their work and graphics systems that simulate how light moves through a scene.

<h2><img src="assets/gallery/terminal-prompt.png" width="35" height="20" alt="" />Tech Stack</h2>

| Area | Tools I use |
| --- | --- |
| Browser systems | `C++` · `Chromium` · `Skia` · `CanvasKit` |
| Graphics | `Metal` · `Vulkan` · `Three.js` |
| Agents | `Python` · `Jev` · `Playwright` |
| Applications | `TypeScript` · `Electron` |

<h2><img src="assets/gallery/terminal-prompt.png" width="35" height="20" alt="" />Featured Projects</h2>

<h3>WebChrome</h3>

<p><sub>Private project</sub></p>

<p>WebChrome explores how to build a <strong>high-performance cloud browser</strong> for people and agents. The client draws a live page locally, and agents can observe and operate the remote browser through an SDK.</p>

<p><img src="assets/gallery/webchrome-schematic.webp" width="100%" alt="Cloud Chromium sends Skia drawing commands and reusable resources to a local client, which draws the same page." /></p>

<details>
  <summary>Rendering and browser control</summary>

<ul>
  <li>Run pages in cloud-hosted Chromium.</li>
  <li>Stream Skia drawing commands and reuse graphics resources for client-side rendering.</li>
  <li>Observe page state and send interactions through the browser SDK.</li>
</ul>
</details>

<h3><a href="https://agent.1000flow.com/">LedgerAsk · AaaS</a></h3>

<a href="assets/ledgerask-aaas-demo.webp"><img src="assets/gallery/ledgerask.webp" align="right" width="28%" alt="LedgerAsk contract-to-invoice matching and Feishu review panel" /></a>

<p>Reconciling invoices against contracts gets tedious when one line item spans multiple records. LedgerAsk helps teams work through those matches without losing track of exceptions.</p>

<p><a href="https://agent.1000flow.com/demo?task=9be608fc-6d79-4640-a3d4-e812eb3767e0&amp;view=chat">Live demo</a></p>

<details>
  <summary>Matching and review</summary>

<ul>
  <li>Propose many-to-many allocations between contract and invoice line items.</li>
  <li>Turn unmatched lines into follow-up tasks.</li>
  <li>Check proposed allocations against the source documents before confirming the Feishu write-back.</li>
</ul>
</details>

<br clear="all" />

<h3><a href="https://github.com/SleepinWei/Scene-Renderer">Scene Renderer</a></h3>

<a href="assets/scene-renderer-cover-v3.jpg"><img src="assets/gallery/scene-renderer.webp" align="right" width="28%" alt="Scene Renderer montage of underwater light, path-traced fur, a procedural forest, and pool caustics" /></a>

<p>Scene Renderer began as a graphics course project at Tongji University and grew into a C++17 testbed for comparing real-time techniques with offline path tracing on the same scenes.</p>

<p><a href="https://github.com/SleepinWei/Scene-Renderer/blob/main/docs/rendering-gallery.md">Rendering gallery</a> · <a href="assets/scene-renderer-cover-v3.sources.md">Image credits</a></p>

<details>
  <summary>Rendering techniques</summary>

<ul>
  <li>Native Metal and Vulkan backends behind a shared rendering interface.</li>
  <li>Real-time lighting, procedural landscapes and water, and GPU-driven geometry LOD.</li>
  <li>Offline CPU and GPU path tracing for effects such as fur, participating media, and caustics.</li>
</ul>
</details>

<br clear="all" />

<h3>WeChatBot</h3>

<a href="assets/wechatbot-inbox.webp"><img src="assets/gallery/wechatbot.webp" align="right" width="28%" alt="WeChatBot inbox with three synthetic documents and a flagged review item" /></a>

<p>Financial documents shared as WeChat photos are easy to lose in chat history and tedious to transcribe. WeChatBot turns those photos into a local inbox for bookkeeping and review.</p>

<p><sub>Synthetic demo</sub></p>

<details>
  <summary>Document processing</summary>

<ul>
  <li>Collect document photos from monitored WeChat groups.</li>
  <li>Extract fields such as document numbers, dates, and amounts with OCR.</li>
  <li>Filter by document type and check extracted fields alongside the source image.</li>
</ul>
</details>

<br clear="all" />

<h3><a href="https://memorybridge-photo-map-zhuyunwei123456-8595.vercel.app/">Our Where</a></h3>

<a href="assets/our-where-preview.jpg"><img src="assets/gallery/our-where.webp" align="right" width="28%" alt="Our Where iOS app showing a Shanghai map with clusters of sample photos" /></a>

<p>After a trip, the photos often stay scattered across everyone's camera rolls. Our Where gives friends one map for revisiting the places they went and seeing what each person captured.</p>

<p><a href="https://testflight.apple.com/join/T3RZgGg7">iOS beta</a> · <a href="https://github.com/SleepinWei/our-where-releases/releases/latest">Android beta</a></p>

<details>
  <summary>Sharing and privacy</summary>

<ul>
  <li>Import photos into a private space shared with permitted members.</li>
  <li>Explore clustered map pins, browse the photo roll, or filter the map by member.</li>
  <li>Hide photos or reduce location precision on the current device.</li>
</ul>
</details>

<br clear="all" />

<h3>Hackathon projects</h3>

<h4><a href="https://github.com/SleepinWei/Jev-LongSeq">Jev LongSeq</a></h4>

<a href="assets/jev-longseq-trace.webp"><img src="assets/gallery/jev-longseq.webp" align="right" width="28%" alt="Trace Studio replaying a rule-based catalog demo with an execution timeline and decision inspector" /></a>

<p>A multi-step browser task can look complete even when a form submission failed or changed the wrong record. Jev LongSeq explores how an agent can track its progress and verify what actually changed.</p>

<details>
  <summary>Verification and replay</summary>

<ul>
  <li>Use an LLM for guidance at key stages while Jev handles successive browser actions.</li>
  <li>Verify saved changes by reading them back in tasks with explicit success conditions.</li>
  <li>Inspect live browser state and replay actions and decisions in Trace Studio.</li>
</ul>
</details>

<br clear="all" />

<h4><a href="https://sleepinwei.github.io/ValleyTown/">ValleyTown</a></h4>

<a href="https://raw.githubusercontent.com/SleepinWei/ValleyTown/main/docs/images/shared-viewer.png"><img src="assets/gallery/valleytown.webp" align="right" width="28%" alt="ValleyTown showing the shared HD-2D town and its resident panel" /></a>

<p>ValleyTown uses <strong>Jev</strong> to explore how stories emerge in an HD-2D town when residents remember their encounters and act on those memories.</p>

<p><a href="https://github.com/SleepinWei/ValleyTown">Repository</a></p>

<details>
  <summary>Resident behavior</summary>

<ul>
  <li>In model mode, Jev selects residents' next actions and conversational intents from options generated by the simulation.</li>
  <li>Meet 24 residents with private memories and evolving relationships through conversations, gifts, and invitations.</li>
  <li>Inspect Jev's choices in the Decision Lab and trace residents' stories back to recorded events.</li>
</ul>
</details>

<br clear="all" />

<h2><img src="assets/gallery/terminal-prompt.png" width="35" height="20" alt="" />GitHub Stats</h2>

<p>
  <a href="https://github.com/SleepinWei?tab=repositories"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fusers%2FSleepinWei&amp;query=%24.public_repos&amp;label=Public%20repos&amp;style=for-the-badge&amp;labelColor=154A46&amp;color=AE4828" alt="Public repositories" /></a>
  <a href="https://github.com/SleepinWei?tab=repositories&amp;sort=stargazers"><img src="https://img.shields.io/github/stars/SleepinWei?affiliations=OWNER&amp;style=for-the-badge&amp;label=Stars&amp;labelColor=154A46&amp;color=AE4828" alt="Stars on my public repositories" /></a>
  <a href="https://github.com/SleepinWei?tab=followers"><img src="https://img.shields.io/github/followers/SleepinWei?style=for-the-badge&amp;label=Followers&amp;labelColor=154A46&amp;color=AE4828" alt="GitHub followers" /></a>
</p>

<h2><img src="assets/gallery/terminal-prompt.png" width="35" height="20" alt="" />Contact</h2>

For project questions or collaboration ideas, [open a public issue on my profile repository](https://github.com/SleepinWei/SleepinWei/issues).

<!--START_SECTION:waka-->
<!--END_SECTION:waka-->
