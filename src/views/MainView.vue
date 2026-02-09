<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

// 定义页面入口数据
const pageItems = ref([
  {
    id: 1,
    icon: '🏠',
    title: '客来福全屋定制',
    description: '展示客来福全屋定制的产品和服务信息',
    link: '/kelaifu'
  },
  {
    id: 2,
    icon: '🛋️',
    title: '全友全屋定制',
    description: '展示全友全屋定制的产品和服务信息',
    link: '/quanyou'
  }
])
</script>

<template>
  <div class="container">
    <h1>全屋定制展示页面</h1>

    <div class="page-list">
      <!-- 使用v-for遍历页面入口数据 -->
      <div v-for="item in pageItems" :key="item.id" class="page-item">
        <div class="page-icon">{{ item.icon }}</div>
        <h2 class="page-title">{{ item.title }}</h2>
        <p class="page-desc">{{ item.description }}</p>
        <router-link :to="item.link" class="page-link">访问页面</router-link>
      </div>
    </div>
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
  background-color: #f5f5f5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 50px;
  color: #2d3748;
}

.page-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.page-item {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  text-align: center;
}

.page-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.page-icon {
  font-size: 4rem;
  margin-bottom: 20px;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #2d3748;
}

.page-desc {
  color: #718096;
  margin-bottom: 25px;
  font-size: 0.95rem;
}

.page-link {
  display: inline-block;
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: background 0.3s ease;
}

.page-link:hover {
  background: linear-gradient(135deg, #5a6fd8 0%, #684190 100%);
}

.vue-app-link {
  display: block;
  text-align: center;
  margin-top: 50px;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.vue-app-link:hover {
  text-decoration: underline;
}
</style>