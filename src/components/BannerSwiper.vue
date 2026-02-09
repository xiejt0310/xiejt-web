<template>
  <!-- 轮播容器：适配全屏宽度，限制高度 -->
  <div class="banner-swiper-container" style="height: 400px;width: 100%; border: 10px solid red;">
    <swiper ref="bannerSwiperRef" :modules="[Autoplay, Navigation, EffectFade, Loop]" :loop="true" :autoplay="{
      delay: 5000,
      disableOnInteraction: false
    }" :speed="800" :slides-per-view="1" class="banner-swiper">
      <!-- 轮播项：循环渲染 -->
      <swiper-slide v-for="(item, index) in bannerList" :key="index">
        <!-- 有链接则包裹a标签，无则直接显示img -->
        <template v-if="item.link">
          <a :href="item.link" target="_blank">
            <img :src="item.imgUrl" alt="banner图" class="banner-img" />
          </a>
        </template>
        <template v-else>
          <img :src="item.imgUrl" alt="banner图" class="banner-img" />
        </template>
      </swiper-slide>

      <!-- 可选：左右切换箭头（如需） -->
      <div class="swiper-button-prev" slot="button-prev"></div>
      <div class="swiper-button-next" slot="button-next"></div>
    </swiper>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
// Swiper8+ 直接从swiper根目录引入模块
import { Autoplay, Navigation, EffectFade } from 'swiper'
// 引入Swiper核心样式和模块样式
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'

// 轮播数据：和官网示例数据一致
const bannerList = [
  {
    imgUrl: 'https://www.quanyouyg.com/resources/assets/images2025//image_1754361449_lzwi63hr.jpg',
    link: ''  // 无跳转链接
  },
  {
    imgUrl: 'https://www.quanyouyg.com/resources/assets/images2025//image_1754361433_Sccu2gvj.jpg',
    link: 'https://www.quanyouyg.com/special_page629.html'  // 带跳转链接
  },
  {
    imgUrl: 'https://www.quanyouyg.com/resources/assets/images2025//image_1754361413_XJcnJVyJ.jpg',
    link: ''  // 无跳转链接
  }
]

// 轮播实例引用（如需手动控制轮播）
const bannerSwiperRef = ref(null)
</script>

<style scoped>
/* 轮播容器样式：适配全屏，限制最大宽度 */
.banner-swiper-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

/* 轮播核心样式 */
.banner-swiper {
  width: 100%;
  height: 100%;
}

/* 轮播图片样式：自适应容器，保持比例 */
.banner-img {
  width: 100%;
  height: auto;
  display: block;
  /* 去除图片默认间隙 */
}

/* 可选：自定义左右箭头样式（如需显示） */
::v-deep .swiper-button-prev,
::v-deep .swiper-button-next {
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  color: #fff;
  top: 50%;
  transform: translateY(-50%);
}

::v-deep .swiper-button-prev::after,
::v-deep .swiper-button-next::after {
  font-size: 16px;
}
</style>