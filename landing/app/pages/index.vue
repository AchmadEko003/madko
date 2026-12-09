<script setup lang="ts">
import { ref } from 'vue'

const explorerRef = ref<any>(null)

function onSelectProduct(id: string) {
  if (explorerRef.value && explorerRef.value.selectProduct) {
    explorerRef.value.selectProduct(id)
  }
}

useSeoMeta({
  title: 'MADKO — ruang aplikasi, game, & eksperimen digital',
  description: 'MADKO adalah rumah bagi berbagai aplikasi — mulai dari MadTools (Live) hingga MadExtractor (Coming Soon).',
})
</script>

<template>
  <main id="content">
    <!-- Hero Section -->
    <HomeHeroSection @selectProduct="onSelectProduct" />

    <!-- Products Section -->
    <HomeProductExplorer ref="explorerRef" />

    <!-- Interactive Live Demo of MadTools -->
    <HomeMadToolsPlayground />

    <!-- FAQ Section -->
    <HomeFaqSection />

    <!-- CTA Closer Section -->
    <HomeCtaCloser />
  </main>
</template>
