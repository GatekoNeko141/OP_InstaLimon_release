<template>
  <HeroSection :release="latest" />
  <BenefitsSection />
  <ProductShowcaseSection />
  <WorkflowSection />
  <FeaturesSection />
  <ScreenshotsSection />
  <WhySection />
  <TechSection />
  <FaqSection />
  <DownloadSection :release="latest" />
</template>

<script setup lang="ts">
import HeroSection from '@/components/sections/HeroSection.vue'
import BenefitsSection from '@/components/sections/BenefitsSection.vue'
import ProductShowcaseSection from '@/components/sections/ProductShowcaseSection.vue'
import WorkflowSection from '@/components/sections/WorkflowSection.vue'
import FeaturesSection from '@/components/sections/FeaturesSection.vue'
import ScreenshotsSection from '@/components/sections/ScreenshotsSection.vue'
import WhySection from '@/components/sections/WhySection.vue'
import TechSection from '@/components/sections/TechSection.vue'
import FaqSection from '@/components/sections/FaqSection.vue'
import DownloadSection from '@/components/sections/DownloadSection.vue'
import { useHome } from './Home'

const { latest } = useHome()
</script>
