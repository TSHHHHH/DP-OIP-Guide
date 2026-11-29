<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import Giscus from '@giscus/vue'
import { giscusConfig } from '../giscus'

const { isDark, frontmatter } = useData()
const route = useRoute()

// Turn off comments on one page with `comments: false` in its frontmatter.
const enabled = computed(() => giscusConfig.categoryId !== '' && frontmatter.value.comments !== false)
</script>

<template>
  <section v-if="enabled" class="comments">
    <h2 class="comments-title">Tips & questions</h2>
    <p class="comments-hint">Add a tip or ask a question about this page. You need a GitHub account.</p>
    <Giscus
      :key="route.path"
      :repo="giscusConfig.repo"
      :repo-id="giscusConfig.repoId"
      :category="giscusConfig.category"
      :category-id="giscusConfig.categoryId"
      mapping="pathname"
      strict="1"
      reactions-enabled="1"
      emit-metadata="0"
      input-position="top"
      :theme="isDark ? 'dark' : 'light'"
      lang="en"
      loading="lazy"
    />
  </section>
</template>

<style scoped>
.comments { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--vp-c-divider); }
.comments-title { margin: 0; font-size: 20px; font-weight: 600; border: 0; padding: 0; }
.comments-hint { margin: 4px 0 16px; font-size: 14px; color: var(--vp-c-text-2); }
</style>
