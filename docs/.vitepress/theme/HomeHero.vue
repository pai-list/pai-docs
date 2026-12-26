<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

type HeroLocale = 'en' | 'ar' | 'zh' | 'hi';

interface HeroCopy {
  eyebrow: string;
  line1: string;
  line2: string;
  copy: string;
  primaryCta: string;
  primaryArrow: string;
  secondaryCta: string;
  gridAria: string;
  cards: [
    { num: string; title: string; desc: string },
    { num: string; title: string; desc: string },
    { num: string; title: string; desc: string },
  ];
}

const COPY: Record<HeroLocale, HeroCopy> = {
  en: {
    eyebrow: 'PI NETWORK × ARTIFICIAL INTELLIGENCE',
    line1: 'Build agents',
    line2: 'with agency.',
    copy: 'PAI is the open agent layer for Pi Network—identity, trust, payments, and skills in one composable toolkit.',
    primaryCta: 'Start building',
    primaryArrow: '→',
    secondaryCta: 'View on GitHub',
    gridAria: 'PAI capabilities',
    cards: [
      { num: '01', title: 'Portable identity', desc: 'DID-native agents' },
      { num: '02', title: 'Verifiable trust', desc: 'Proof, not promises' },
      { num: '03', title: 'Native payments', desc: 'Earn in Pi' },
    ],
  },
  ar: {
    eyebrow: 'شبكة PI × الذكاء الاصطناعي',
    line1: 'ابنِ وكلاء ذكاء',
    line2: 'بسيادة حقيقية.',
    copy: 'PAI هي طبقة الوكلاء المفتوحة لشبكة Pi — الهوية والثقة والمدفوعات والمهارات في حزمة واحدة قابلة للتركيب.',
    primaryCta: 'ابدأ البناء',
    primaryArrow: '←',
    secondaryCta: 'عرض على GitHub',
    gridAria: 'قدرات PAI',
    cards: [
      { num: '01', title: 'هوية قابلة للنقل', desc: 'وكلاء مبنيون على DID' },
      { num: '02', title: 'ثقة قابلة للتحقق', desc: 'إثبات لا وعود' },
      { num: '03', title: 'مدفوعات أصلية', desc: 'اربح بعملة Pi' },
    ],
  },
  zh: {
    eyebrow: 'PI NETWORK × 人工智能',
    line1: '构建真正',
    line2: '自主的智能体。',
    copy: 'PAI 是 Pi Network 的开放智能体层——将身份、信任、支付与技能整合在一套可组合工具包中。',
    primaryCta: '开始构建',
    primaryArrow: '→',
    secondaryCta: '查看 GitHub',
    gridAria: 'PAI 核心能力',
    cards: [
      { num: '01', title: '便携式身份', desc: '原生 DID 智能体' },
      { num: '02', title: '可验证信任', desc: '凭据而非承诺' },
      { num: '03', title: '原生支付', desc: '以 Pi 赚取收益' },
    ],
  },
  hi: {
    eyebrow: 'PI NETWORK × कृत्रिम बुद्धिमत्ता',
    line1: 'बनाएं ऐसे एजेंट',
    line2: 'जो हों संप्रभु।',
    copy: 'PAI, Pi Network के लिए ओपन एजेंट लेयर है — पहचान, विश्वास, भुगतान और कौशल एक ही टूलकिट में।',
    primaryCta: 'निर्माण शुरू करें',
    primaryArrow: '→',
    secondaryCta: 'GitHub पर देखें',
    gridAria: 'PAI क्षमताएं',
    cards: [
      { num: '01', title: 'पोर्टेबल पहचान', desc: 'DID-आधारित एजेंट' },
      { num: '02', title: 'सत्यापन योग्य विश्वास', desc: 'प्रमाण, वादे नहीं' },
      { num: '03', title: 'नेटिव भुगतान', desc: 'Pi में कमाई करें' },
    ],
  },
};

const { lang } = useData();
const locale = computed<HeroLocale>(() => {
  const code = (lang.value || 'en').toLowerCase().slice(0, 2);
  if (code === 'ar' || code === 'zh' || code === 'hi') return code;
  return 'en';
});
const t = computed(() => COPY[locale.value]);
</script>

<template>
  <section class="pai-hero">
    <div class="pai-orb pai-orb-one"></div>
    <div class="pai-orb pai-orb-two"></div>
    <p class="eyebrow">{{ t.eyebrow }}</p>
    <h1>
      {{ t.line1 }}<br /><span>{{ t.line2 }}</span>
    </h1>
    <p class="copy">{{ t.copy }}</p>
    <div class="actions">
      <a class="action primary" :href="withBase('/getting-started/overview')"
        >{{ t.primaryCta }} <span>{{ t.primaryArrow }}</span></a
      >
      <a class="action secondary" href="https://github.com/pai-list"
        >{{ t.secondaryCta }} <span>↗</span></a
      >
    </div>
    <div class="hero-grid" :aria-label="t.gridAria">
      <div v-for="card in t.cards" :key="card.num">
        <b>{{ card.num }}</b>
        <strong>{{ card.title }}</strong>
        <span>{{ card.desc }}</span>
      </div>
    </div>
  </section>
</template>
