<script setup lang="ts">
import { ref } from 'vue'

const { currentLocale } = useLanguage()
const explorerRef = ref<any>(null)

function onSelectProduct(id: string) {
  if (explorerRef.value && explorerRef.value.selectProduct) {
    explorerRef.value.selectProduct(id)
  }
}

const seoTitle = () =>
  currentLocale.value === 'en'
    ? 'MADKO — Creative Space for Web Apps, Utilities & Digital Experiments'
    : 'MADKO — Ruang Aplikasi Web, Utilitas Praktis, & Eksperimen Digital'

const seoDesc = () =>
  currentLocale.value === 'en'
    ? 'MADKO is home to practical web apps built to make things easy while respecting privacy—starting with MadTools (Live) and MadExtractor (Coming Soon).'
    : 'MADKO adalah rumah bagi berbagai aplikasi web praktis yang menghormati privasi—mulai dari MadTools (Live) hingga MadExtractor (Coming Soon).'

useSeoMeta({
  title: seoTitle,
  description: seoDesc,
  ogTitle: seoTitle,
  ogDescription: seoDesc,
  ogUrl: 'https://madko.id/',
  ogLocale: () => (currentLocale.value === 'en' ? 'en_US' : 'id_ID'),
  twitterTitle: seoTitle,
  twitterDescription: seoDesc,
})

useHead({
  link: [{ rel: 'canonical', href: 'https://madko.id/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'MADKO',
            url: 'https://madko.id',
            logo: 'https://madko.id/apple-touch-icon.png',
          },
          {
            '@type': 'WebSite',
            name: 'MADKO',
            url: 'https://madko.id',
            inLanguage: ['id-ID', 'en-US'],
          },
        ],
      }),
    },
  ],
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
