<template>
  <div class="quanyou-page">
    <!--搜索-->
    <div style="display: none">
      <img src="https://www.quanyouyg.com/resources/assets/images2025//qys.jpg" alt="全友全屋定制" />
    </div>
    <div class="pc2023">
      <header ref="headerRef">
        <a href="/quanyou" class="logo" style="font-size: 30px;font-weight: bold;color: #bc0000;">
          佳家全屋定制
        </a>
        <nav>
          <ul>
            <li>
              <a class="active" href="/quanyou">首页</a>
            </li>
            <li>
              <a href="/quanyou">全屋定制</a>
            </li>
            <li>
              <a href="/quanyou">精美案例</a>
            </li>
            <li>
              <a href="/quanyou">家装攻略</a>
            </li>
            <li>
              <a href="/quanyou">客户美家</a>
            </li>
            <li>
              <a target="_blank" href="/quanyou">品牌实力</a>
            </li>
          </ul>
        </nav>
        <div class="serachBox">
          <a href="tel:13333333333" class="phoneBox">
            <img src="https://www.quanyouyg.com/resources/assets/images2025//phoneIcon.png" alt="" />13333333333
          </a>
          <div class="wechat">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//wechatIcon.png" alt="" />
            </div>
            <div class="img">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//qcrode2025.jpg" />
              <p>扫码领取免费设计</p>
            </div>
          </div>
        </div>
      </header>
    </div>

    <div class="privacyModal">
      <div class="close">
        <img src="https://www.quanyouyg.com/resources/assets/images2025//close_btn.png" />
      </div>
      <div class="privacy">
        <div class="tit">全友用户隐私政策</div>
        <div class="des"></div>
      </div>
    </div>
    <div class="m_search_box">
      <div class="st">
        <input type="text" placeholder="请输入要搜索的关键字" />
        <div class="msbtn"><span class="iconfont"></span></div>
      </div>
      <div class="backSearch">返回</div>
      <div class="st_des">
        <a href="/quanyou" target="_blank">16800元定制套餐</a>
        <a href="/quanyou" target="_blank">19800绿色生态板套餐</a>
        <a href="/quanyou" target="_blank">28888元时尚整家套餐</a>
        <a href="/quanyou" target="_blank">4999元整体橱柜套餐</a>
        <a href="/quanyou" target="_blank">B.Duck小黄鸭联名系列</a>
        <a href="/quanyou" target="_blank">功能房定制</a>
      </div>
    </div>

    <div class="advisoryBtn free-design">
      <a href="javascript:void(0)">
        <div class="icon">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//lihe.png" alt="" />
        </div>
        <p>抢0元<br />设计</p>
      </a>
    </div>

    <div class="lightBox">
      <div class="design-box">
        <img src="https://www.quanyouyg.com/resources/assets/images2025//free-design-bg.png" />
        <div class="design-form">
          <div class="input">
            <label>您的姓名</label>
            <input type="text" class="freeName" placeholder="请输入您的姓名" />
          </div>
          <div class="input">
            <label>联系方式</label>
            <input type="text" class="freeTel" placeholder="请输入您的联系方式" maxlength="11"
              onkeyup="value=value.replace(/[^\d]/g,&#39;&#39;)" />
          </div>
          <div class="input">
            <label>房屋类型</label>
            <div class="house-type">
              <div class="item active" data-title="毛坯">
                <p>毛坯房</p>
              </div>
              <div class="item" data-title="翻新房">
                <p>二手房</p>
              </div>
              <div class="item" data-title="精装">
                <p>精装房</p>
              </div>
            </div>
          </div>
          <div class="sign_tips">
            <div class="checkbox"></div>
            <p>我已详细阅读并同意</p>
            <a class="qy-policy">全友用户隐私政策</a>
          </div>
        </div>
        <div class="free-submit">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//free-design-submit.png" />
        </div>
        <div class="design-close">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//close_btn.png" />
        </div>
      </div>
    </div>
    <main class="indexNews">
      <div
        class="swiper bannerSwiper swiper-fade swiper-initialized swiper-horizontal swiper-watch-progress swiper-backface-hidden">

        <!-- 轮播容器：适配全屏宽度，限制高度 -->
        <div class="swiper-wrapper banner-swiper-container">
          <swiper ref="bannerSwiperRef" :modules="[Autoplay, Navigation, EffectFade]" :loop="true" :autoplay="{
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

        <canvas id="wave1" width="1528" height="150"></canvas>
        <span class="swiper-notification" aria-live="assertive" aria-atomic="true"></span>
      </div>
      <div class="f1">
        <div class="f1Box">
          <a class="item wow he_fadeup1 animated" data-wow-delay="0s"
            style="visibility: visible; animation-delay: 0s; animation-name: fadeIniup">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//icon1s.png" alt="" />
            </div>
            <div class="name">在线预约</div>
          </a>
          <a class="item wow he_fadeup1 animated" data-wow-delay=".2s"
            style="visibility: visible; animation-delay: 0.2s; animation-name: fadeIniup">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//icon2.png" alt="" />
            </div>
            <div class="name">免费量尺</div>
          </a>
          <a class="item wow he_fadeup1 animated" data-wow-delay=".4s"
            style="visibility: visible; animation-delay: 0.4s; animation-name: fadeIniup">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//icon3.png" alt="" />
            </div>
            <div class="name">免费设计</div>
          </a>
          <a class="item wow he_fadeup1 animated" data-wow-delay=".6s"
            style="visibility: visible; animation-delay: 0.6s; animation-name: fadeIniup">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//icon4.png" alt="" />
            </div>
            <div class="name">免费安装</div>
          </a>
          <a class="item wow he_fadeup1 animated" data-wow-delay=".8s"
            style="visibility: visible; animation-delay: 0.8s; animation-name: fadeIniup">
            <div class="icon">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//icon5.png" alt="" />
            </div>
            <div class="name">终身维护</div>
          </a>
        </div>
      </div>
      <div class="f3">
        <div class="titImg wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//ntit2.png" alt="" />
        </div>
        <div class="pc">
          <div class="f3Box">
            <a href="/quanyou" class="item wow he_fadeup1 animated" data-wow-delay="0s"
              style="visibility: visible; animation-delay: 0s; animation-name: fadeIniup">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//img5.jpg" alt="" />
            </a>
            <a href="/quanyou" class="item wow he_fadeup1 animated" data-wow-delay="0.2s"
              style="visibility: visible; animation-delay: 0.2s; animation-name: fadeIniup">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//img6.jpg" alt="" />
            </a>
            <a href="/quanyou" class="item wow he_fadeup1 animated" data-wow-delay="0.4s"
              style="visibility: visible; animation-delay: 0.4s; animation-name: fadeIniup">
              <img src="https://www.quanyouyg.com/resources/assets/images2025//img7.jpg" alt="" />
            </a>
          </div>
        </div>
        <div class="mobile2">
          <div class="swiper activeSwiper wow he_fadeup1 animated"
            style="visibility: visible; animation-name: fadeIniup">
            <div class="swiper-wrapper">
              <div class="swiper-slide">
                <a href="/quanyou" class="item">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//img5(1).jpg" alt="" />
                </a>
              </div>
              <div class="swiper-slide">
                <a href="/quanyou" class="item">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//img6(1).jpg" alt="" />
                </a>
              </div>
              <div class="swiper-slide">
                <a href="/quanyou" class="item">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//img7(1).jpg" alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="f4 wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
        <img
          data-src="http://quanyou-weboss.oss-cn-chengdu.aliyuncs.com/quanyouyg/images/2025/08/05/image_1754366678_pSKFw7yL.jpg"
          alt="" class="lazy-img"
          src="https://www.quanyouyg.com/resources/assets/images2025//image_1754366678_pSKFw7yL.jpg" />
      </div>
      <div class="f7">
        <div class="titImg wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//ntit5.png" alt="" />
        </div>
        <div class="f7des pc wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
          智能设备群&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;专业研发中心&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;绿色产业链&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;一站式购物体验
        </div>
        <div class="f7des mobile2 wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
          智能设备群&nbsp;&nbsp;专业研发中心&nbsp;&nbsp;绿色产业链&nbsp;&nbsp;一站式购物体验
        </div>
        <div class="f7Box wow he_fadeup1 animated" style="visibility: visible; animation-name: fadeIniup">
          <div class="right mobile2">
            <div class="img" style="
                background: url(&#39;/resources/assets/images2025/img15.jpg&#39;) center no-repeat;
              "></div>
          </div>
          <div class="left">
            <div class="t">全国客服热线</div>
            <a href="tel:13333333333" class="phone">
              <div class="icon">
                <img src="https://www.quanyouyg.com/resources/assets/images2025//icon14.png" alt="" />
              </div>
              <p>13333333333</p>
            </a>
            <div class="linkBoxs">
              <a class="link repair-link">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon8.png" alt="" />
                </div>
                <p>在线报修</p>
              </a>
              <a class="link">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon9.png" alt="" />
                </div>
                <p>领取更多案例</p>
                <div class="qrcode">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//qcrode2025(1).jpg" />
                </div>
              </a>
              <a href="/quanyou" target="_blank" class="link">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon10.png" alt="" />
                </div>
                <p>官方旗舰店</p>
              </a>
              <a class="link kefu">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon11.png" alt="" />
                </div>
                <p>预约免费设计</p>
              </a>
              <a href="/quanyou" target="_blank" class="link">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon12.png" alt="" />
                </div>
                <p>在线咨询</p>
              </a>
              <a href="/quanyou" target="_blank" class="link">
                <div class="icon">
                  <img src="https://www.quanyouyg.com/resources/assets/images2025//icon13.png" alt="" />
                </div>
                <p>附近门店</p>
              </a>
            </div>
          </div>
          <div class="right pc">
            <div class="img" style="
                background: url('https://www.quanyouyg.com/resources/assets/images2025/img15.jpg') center no-repeat;
              "></div>
          </div>
        </div>
        <div class="f7Img">
          <img src="https://www.quanyouyg.com/resources/assets/images2025//img16.jpg" alt="" />
        </div>
        <div class="f7Info">
          <p>山西太原</p>
          <p>
            <a href="/quanyou">©山西太原公司 </a>
          </p>
        </div>
      </div>
    </main>
  </div>
</template>



<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import 'swiper/css/effect-fade'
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
    // imgUrl: '@/assets/quanyou/image_1754361433_Sccu2gvj.jpg',
    imgUrl: new URL('@/assets/quanyou/image_1754361449_lzwi63hr.jpg', import.meta.url).href,
    link: ''  // 无跳转链接
  },
  {
    imgUrl: new URL('@/assets/quanyou/image_1754361433_Sccu2gvj.jpg', import.meta.url).href,
    link: ''  // 无跳转链接
  }
]

// 轮播实例引用（如需手动控制轮播）
const bannerSwiperRef = ref(null)

// header引用
const headerRef = ref(null)

// 滚动处理函数
const handleScroll = () => {
  if (headerRef.value) {
    if (window.scrollY > 0) {
      headerRef.value.classList.add('active')
    } else {
      headerRef.value.classList.remove('active')
    }
  }
}

// 挂载时添加滚动监听
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

// 卸载时移除滚动监听
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>


<style>
/* 引入样式 */
@import '@/assets/quanyou/jquery.fancybox.min.css';
@import '@/assets/quanyou/dingzhi.shuwon.css';
@import '@/assets/quanyou/quanyou.shutime.css';

/* 确保页面扩展到全屏宽度 */
.quanyou-page {
  width: 100vw;
  min-width: 100vw;
  max-width: 100vw;
  position: relative;
  left: 0;
  right: 0;
  overflow-x: hidden;
}

/* 基础样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f8fafc;
}

/* 确保所有内容区块扩展到全屏宽度 */
.pc2023 header,
.indexNews,
.pc {
  width: 100%;
  max-width: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .quanyou-page {
    width: 100%;
    min-width: 100%;
    max-width: 100%;
  }
}

.indexNews .f1 .f1Box .item:hover {
  color: #31D0A0;
  background: transparent;
}
</style>