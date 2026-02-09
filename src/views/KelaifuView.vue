<script setup>
import { ref } from 'vue'

// 定义产品数据
const products = ref([
  {
    icon: '🏠',
    title: '现代极简风',
    description: '以紫棠主色调，用浓郁的色彩表达多元化的情绪；多层板的运用，以稳固性、性价比打造环保时尚的家居空间。'
  },
  {
    icon: '🌊',
    title: '意式侘寂风',
    description: '以鸢尾蓝为主色调，搭配苹果金、极光白等配色，打造自然和美之境；铝蜂窝填充多层板保障基础功能品质。'
  },
  {
    icon: '💎',
    title: '奢侈风',
    description: '蝶变系列以差异化品牌战略打造高格调家居场景，以年轻化视觉演绎新贵生活的体验化场景。'
  },
  {
    icon: '⚡',
    title: '新中式混搭风',
    description: '当国潮成为新潮流，新中式的雅致与古韵备受青睐，以现代眼光精雕细琢古风经典元素。'
  }
])

// 定义统计数据
const stats = ref([
  { value: '300亩', label: '工厂占地' },
  { value: '100+项', label: '发明专利' },
  { value: '1000+家', label: '全国门店' },
  { value: '100+种', label: '产品系列' }
])
</script>

<template>
  <div class="kelaifu-page">
    <!-- 头部区域 -->
    <header class="header">
      <div class="container">
        <h1>佳家全屋定制</h1>
        <p>水漆衣柜水漆全屋定制 · 高端定制衣柜加盟</p>
        <p>创建于2003年，专注全屋定制21年，服务1000万+家庭</p>
      </div>
    </header>

    <!-- 产品展示 -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">全屋定制系列</h2>
        <p class="section-subtitle">多元化风格，满足不同家庭需求</p>

        <div class="products">
          <div class="product-card" v-for="(product, index) in products" :key="index">
            <div class="product-icon">{{ product.icon }}</div>
            <h3 class="product-title">{{ product.title }}</h3>
            <p class="product-desc">{{ product.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 关于我们 -->
    <section class="section about">
      <div class="container">
        <h2 class="section-title">关于佳家</h2>

        <div class="about-content">
          <div>
            <p class="about-text">
              佳家智能科技股份有限公司创建于2003年，总部位于安徽合肥，主营产品有衣柜、橱柜、智能家具、门墙柜一体化等高端水漆产品，主营业务有零售、智能整装、GH
              CASA高端定制、海外业务等四大板块，是一家集研发、销售、生产、售后于一体的大规模、个性化定制家居股份制公司。
            </p>

            <p class="about-text">
              目前，佳家拥有华东新桥、华东瑶海两大信息化、智能化生产基地，总生产面积近300亩。截至2023年，已取得国家认证专利技术100余项，并与中国科学院合肥智能机械研究所、中国科学技术大学、合肥工业大学、南京林业大学、安徽农业大学等全国知名院校和科研院所合作，进行技术创新升级和产品结构优化，构建大规模、个性化的智能制造定制模式。
            </p>

            <div class="stats">
              <div class="stat" v-for="(stat, index) in stats" :key="index">
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-label">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <div>
            <div style="
                    width: 100%;
                    height: 300px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 4rem;
                    color: white;
                  ">
              🏭
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 精品案例 -->
    <section class="section cases">
      <div class="container">
        <h2 class="section-title">精品案例</h2>
        <p class="section-subtitle">真实案例展示，见证品质实力</p>

        <div class="case-grid">
          <div class="case-card">
            <div class="case-image">🏰</div>
            <div class="case-content">
              <h3 class="case-title">149m²意式轻奢大平层</h3>
              <p class="case-desc">诠释至臻格调，感悟鎏金岁月</p>
            </div>
          </div>

          <div class="case-card">
            <div class="case-image">🎂</div>
            <div class="case-content">
              <h3 class="case-title">210㎡现代奶油风底复美宅</h3>
              <p class="case-desc">温柔缱绻，筑就慢调生活栖息地</p>
            </div>
          </div>

          <div class="case-card">
            <div class="case-image">🌊</div>
            <div class="case-content">
              <h3 class="case-title">200㎡现代简约风</h3>
              <p class="case-desc">拥抱纯粹与宁静，简简单单可抵岁月漫长</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 新闻动态 -->
    <section class="section news">
      <div class="container">
        <h2 class="section-title">新闻动态</h2>
        <p class="section-subtitle">了解最新企业资讯和行业动态</p>

        <div class="news-grid">
          <article class="news-card">
            <div class="news-date">2026-01-20</div>
            <h3 class="news-title">百舸争流立潮头 | 佳家2026核心经销商大会共鉴水漆新战略</h3>
            <p class="news-excerpt">
              2026年1月16日至17日，佳家智能科技股份有限公司2026年核心经销商大会在郑州隆重召开...
            </p>
          </article>

          <article class="news-card">
            <div class="news-date">2025-11-06</div>
            <h3 class="news-title">《"三品"看安徽》家居品牌佳家｜高端定制"触手可及"~</h3>
            <p class="news-excerpt">
              日前，安徽省工业和信息化厅联合安徽经济报推出《"三品"看安徽》系列报道...
            </p>
          </article>

          <article class="news-card">
            <div class="news-date">2025-07-07</div>
            <h3 class="news-title">战鼓雷鸣 征程再启丨佳家7月启动大会圆满召开!</h3>
            <p class="news-excerpt">
              仲夏盛景，激情澎湃。2025年7月5日，佳家7月启动大会于合肥瑶海总部隆重举行...
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section class="section contact">
      <div class="container">
        <h2 class="section-title" style="color: white">联系我们</h2>
        <p class="section-subtitle" style="color: rgba(255, 255, 255, 0.8)">
          专业团队为您服务
        </p>

        <div class="contact-grid">
          <div class="contact-item">
            <div class="contact-icon">📞</div>
            <div class="contact-label">专属顾问</div>
            <div class="contact-value">17636669515</div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">🎧</div>
            <div class="contact-label">专属顾问</div>
            <div class="contact-value">17636669515</div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">📍</div>
            <div class="contact-label">地址</div>
            <div class="contact-value">山西太原</div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">⏰</div>
            <div class="contact-label">服务时间</div>
            <div class="contact-value">7×24小时</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <p>佳家工作室</p>
      </div>
    </footer>
  </div>
</template>

<style>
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

.kelaifu-page {
  /* 确保页面扩展到全屏宽度 */
  width: 100vw !important;
  min-width: 100vw !important;
  max-width: 100vw !important;
  position: relative !important;
  left: 0 !important;
  right: 0 !important;
  overflow-x: hidden !important;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  position: unset;
}

.header h1 {
  font-size: 3rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.header p {
  font-size: 1.2rem;
  margin-bottom: 10px;
  opacity: 0.9;
}

.section {
  padding: 60px 0;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #2d3748;
  margin-bottom: 40px;
}

.section-subtitle {
  text-align: center;
  font-size: 1.1rem;
  color: #718096;
  margin-bottom: 50px;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 30px;
}

.product-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  text-align: center;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.product-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
}

.product-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #2d3748;
}

.product-desc {
  color: #718096;
  line-height: 1.6;
}

.about {
  background: white;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.about-text {
  color: #4a5568;
  line-height: 1.8;
  margin-bottom: 30px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.stat {
  background: #f7fafc;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 5px;
}

.stat-label {
  color: #718096;
  font-size: 0.9rem;
}

.cases {
  background: #f8fafc;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.case-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.case-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.case-image {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #a0aec0;
}

.case-content {
  padding: 25px;
}

.case-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #2d3748;
}

.case-desc {
  color: #718096;
  font-size: 0.95rem;
  line-height: 1.5;
}

.news {
  background: white;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.news-card {
  background: #f8fafc;
  border-radius: 12px;
  padding: 25px;
  transition: background-color 0.3s ease;
}

.news-card:hover {
  background-color: #edf2f7;
}

.news-date {
  color: #a0aec0;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.news-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #2d3748;
  line-height: 1.4;
}

.news-excerpt {
  color: #718096;
  font-size: 0.95rem;
  line-height: 1.6;
}

.contact {
  background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
  color: white;
  text-align: center;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  margin-top: 40px;
}

.contact-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.contact-icon {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  font-size: 1.5rem;
}

.contact-label {
  font-weight: 600;
  margin-bottom: 5px;
}

.contact-value {
  font-size: 1.1rem;
  opacity: 0.9;
}

.footer {
  background: #1a2024;
  color: white;
  text-align: center;
  padding: 30px 0;
  font-size: 0.9rem;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 2rem;
  }

  .about-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .products {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
}

@media (max-width: 480px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>