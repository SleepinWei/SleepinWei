<p>
  <img src="assets/gallery/profile-banner.webp" width="100%" alt="SleepinWei — Building agents, rendering worlds, shipping useful tools." />
</p>

<p>Computer Science master's student at <strong>Tongji University</strong> · 2024–present</p>

<h2>Projects</h2>

<p>
  <img src="assets/gallery/webchrome.webp" width="100%" alt="WebChrome diagram showing cloud Chromium sending Skia drawing commands and resources to a client that redraws the page locally" />
</p>

<h3>WebChrome</h3>

<p>WebChrome explores how to build a <strong>high-performance cloud browser</strong> for people and agents. The client draws a live page locally, and agents can observe and operate the remote browser through an SDK.</p>
<ul>
  <li>Run pages in cloud-hosted Chromium.</li>
  <li>Stream Skia drawing commands and reuse graphics resources for client-side rendering.</li>
  <li>Observe page state and send interactions through the browser SDK.</li>
</ul>
<p><sub>Private project</sub></p>

<table role="presentation" width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="assets/ledgerask-aaas-demo.webp"><img src="assets/gallery/ledgerask.webp" width="100%" alt="LedgerAsk contract-to-invoice matching and Feishu review panel" /></a>
      <h3><a href="https://agent.1000flow.com/">LedgerAsk · AaaS</a></h3>
      <p>Reconciling invoices against contracts gets tedious when one line item spans multiple records. LedgerAsk helps teams work through those matches without losing track of exceptions.</p>
      <ul>
        <li>Propose many-to-many allocations between contract and invoice line items.</li>
        <li>Turn unmatched lines into follow-up tasks.</li>
        <li>Check proposed allocations against the source documents before confirming the Feishu write-back.</li>
      </ul>
      <a href="https://agent.1000flow.com/demo?task=9be608fc-6d79-4640-a3d4-e812eb3767e0&amp;view=chat">Live demo</a>
    </td>
    <td width="50%" valign="top">
      <a href="assets/scene-renderer-cover-v3.jpg"><img src="assets/gallery/scene-renderer.webp" width="100%" alt="Scene Renderer montage of underwater light, path-traced fur, a procedural forest, and pool caustics" /></a>
      <h3><a href="https://github.com/SleepinWei/Scene-Renderer">Scene Renderer</a></h3>
      <p>Scene Renderer began as a graphics course project at Tongji University and grew into a C++17 testbed for comparing real-time techniques with offline path tracing on the same scenes.</p>
      <ul>
        <li>Native Metal and Vulkan backends behind a shared rendering interface.</li>
        <li>Real-time lighting, procedural landscapes and water, and GPU-driven geometry LOD.</li>
        <li>Offline CPU and GPU path tracing for effects such as fur, participating media, and caustics.</li>
      </ul>
      <a href="https://github.com/SleepinWei/Scene-Renderer/blob/main/docs/rendering-gallery.md">Rendering gallery</a> · <a href="assets/scene-renderer-cover-v3.sources.md">Image credits</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="assets/wechatbot-inbox.webp"><img src="assets/gallery/wechatbot.webp" width="100%" alt="WeChatBot inbox with three synthetic documents and a flagged review item" /></a>
      <h3>WeChatBot</h3>
      <p>Financial documents shared as WeChat photos are easy to lose in chat history and tedious to transcribe. WeChatBot turns those photos into a local inbox for bookkeeping and review.</p>
      <ul>
        <li>Collect document photos from monitored WeChat groups.</li>
        <li>Extract fields such as document numbers, dates, and amounts with OCR.</li>
        <li>Filter by document type and check extracted fields alongside the source image.</li>
      </ul>
      <sub>Synthetic demo</sub>
    </td>
    <td width="50%" valign="top">
      <a href="assets/our-where-preview.jpg"><img src="assets/gallery/our-where.webp" width="100%" alt="Our Where iOS app showing a Shanghai map with clusters of sample photos" /></a>
      <h3><a href="https://memorybridge-photo-map-zhuyunwei123456-8595.vercel.app/">Our Where</a></h3>
      <p>After a trip, the photos often stay scattered across everyone's camera rolls. Our Where gives friends one map for revisiting the places they went and seeing what each person captured.</p>
      <ul>
        <li>Import photos into a private space shared with permitted members.</li>
        <li>Explore clustered map pins, browse the photo roll, or filter the map by member.</li>
        <li>Hide photos or reduce location precision on the current device.</li>
      </ul>
      <a href="https://testflight.apple.com/join/T3RZgGg7">iOS beta</a> · <a href="https://github.com/SleepinWei/our-where-releases/releases/latest">Android beta</a>
    </td>
  </tr>
</table>

<h2>Hackathon</h2>

<table role="presentation" width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="assets/jev-longseq-trace.webp"><img src="assets/gallery/jev-longseq.webp" width="100%" alt="Trace Studio replaying a rule-based catalog demo with an execution timeline and decision inspector" /></a>
      <h3><a href="https://github.com/SleepinWei/Jev-LongSeq">Jev LongSeq</a></h3>
      <p>A multi-step browser task can look complete even when a form submission failed or changed the wrong record. Jev LongSeq explores how an agent can track its progress and verify what actually changed.</p>
      <ul>
        <li>Use an LLM for guidance at key stages while Jev handles successive browser actions.</li>
        <li>Verify saved changes by reading them back in tasks with explicit success conditions.</li>
        <li>Inspect live browser state and replay actions and decisions in Trace Studio.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://raw.githubusercontent.com/SleepinWei/ValleyTown/main/docs/images/shared-viewer.png"><img src="assets/gallery/valleytown.webp" width="100%" alt="ValleyTown showing the shared HD-2D town and its resident panel" /></a>
      <h3><a href="https://sleepinwei.github.io/ValleyTown/">ValleyTown</a></h3>
      <p>ValleyTown uses <strong>Jev</strong> to explore how stories emerge in an HD-2D town when residents remember their encounters and act on those memories.</p>
      <ul>
        <li>In model mode, Jev selects residents' next actions and conversational intents from options generated by the simulation.</li>
        <li>Meet 24 residents with private memories and evolving relationships through conversations, gifts, and invitations.</li>
        <li>Inspect Jev's choices in the Decision Lab and trace residents' stories back to recorded events.</li>
      </ul>
      <a href="https://github.com/SleepinWei/ValleyTown">Repository</a>
    </td>
  </tr>
</table>

<!--START_SECTION:waka-->
<!--END_SECTION:waka-->
