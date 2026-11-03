<script>
  import AboutIntro from '$lib/components/about/AboutIntro.svelte';
  import AboutCard from '$lib/components/about/AboutCard.svelte';
  import ResumeEntry from '$lib/components/about/ResumeEntry.svelte';
  import SkillsList from '$lib/components/about/SkillsList.svelte';
  import PublicationList from '$lib/components/about/PublicationList.svelte';
  import { education, research, industry, skills, publications } from '$lib/data/profile.js';
</script>

<svelte:head>
  <title>About Junli Gong | Junli’s Arcade</title>
  <meta
    name="description"
    content="Meet Junli Gong, a Northeastern computer science graduate student researching efficient AI systems, multimodal models, and distributed inference."
  />
</svelte:head>

<AboutIntro />
<div class="about-sections">
  <AboutCard id="education-title" title="Education">
    {#each education as entry, index (entry.id)}<ResumeEntry
        {entry}
        divided={index > 0}
        education
      />{/each}
  </AboutCard>
  <AboutCard id="research-title" title="Research experience">
    {#each research as entry, index (entry.id)}<ResumeEntry {entry} divided={index > 0} />{/each}
  </AboutCard>
  <AboutCard id="industry-title" title="Industry experience">
    {#each industry as entry, index (entry.id)}<ResumeEntry {entry} divided={index > 0} />{/each}
  </AboutCard>
  <AboutCard id="skills-title" title="Skills"><SkillsList {skills} /></AboutCard>
  <AboutCard id="publications-title" title="Selected publications"
    ><PublicationList {publications} /></AboutCard
  >
</div>

<style>
  .about-sections {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: var(--space-8);
    width: 100%;
  }
</style>
