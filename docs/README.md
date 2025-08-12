---
pageLayout: 'home'
config:
  - type: banner
    full: true
    banner: https://wp.upx8.com/api.php?content=风景
    bannerMask:
      light: 0.5
      dark: 0.3
    hero:
      name: Rowan
      tagline: false
      text: xkwang7-c@my.cityu.edu.hk
      #actions:
      # - text: Github
      #   link: https://github.com/rowanwang6
      #  theme: brand
---

<!-- <style lang="scss">
/* Google Fonts */
@import url(https://fonts.googleapis.com/css?family=Anonymous+Pro);

/* 强制重置banner样式，覆盖主题默认 */
.vp-home-banner {
height: 100vh !important;
width: 100% !important;
max-width: 100% !important;
margin: 0 !important;
position: relative !important;
overflow: hidden !important;
/* 清除主题可能设置的background */
background-image: none !important;
background-color: transparent !important;
}

/* 使用伪元素来创建渐变背景层 */
.vp-home-banner::before {
content: '' !important;
position: absolute !important;
top: 0 !important;
left: 0 !important;
right: 0 !important;
bottom: 0 !important;
width: 100% !important;
height: 100% !important;
z-index: -1 !important;
background: linear-gradient(135deg,
  #667eea 0%,
  #764ba2 25%,
  #f093fb 50%,
  #f5576c 75%,
  #4facfe 100%) !important;
background-size: 400% 400% !important;
background-attachment: fixed !important;
animation: gradientShift 8s ease infinite !important;
transition: opacity 0.8s ease-in-out !important;
opacity: 1 !important;
}

/* 当有图片时隐藏渐变层 */
.vp-home-banner.has-image::before {
opacity: 0 !important;
animation: none !important;
}

/* 动态渐变动画 */
@keyframes gradientShift {
0% { background-position: 0% 50%; }
50% { background-position: 100% 50%; }
100% { background-position: 0% 50%; }
}

/* 随机图片样式 - 强制覆盖主题样式 */
.vp-home-banner.has-image {
background-size: cover !important;
background-position: center !important;
background-repeat: no-repeat !important;
}

/* 加载指示器 */
.banner-loading {
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
z-index: 10;
color: rgba(255, 255, 255, 0.8);
font-size: 14px;
display: flex;
align-items: center;
gap: 8px;
}

.loading-spinner {
width: 20px;
height: 20px;
border: 2px solid rgba(255, 255, 255, 0.3);
border-radius: 50%;
border-top-color: rgba(255, 255, 255, 0.8);
animation: spin 1s linear infinite;
}

@keyframes spin {
to {
  transform: rotate(360deg);
}
}

/* 图片淡入效果 */
.vp-home-banner.image-loaded {
animation: imageReveal 0.8s ease-out;
}

@keyframes imageReveal {
from {
  opacity: 0;
  transform: scale(1.02);
}
to {
  opacity: 1;
  transform: scale(1);
}
}

/* 响应式优化 */
@media (max-width: 768px) {
.vp-home-banner {
  height: 80vh;
}
}

</style>

<script setup>
import { onMounted, nextTick } from 'vue'

// 图片API配置
const imageAPIs = [
'https://wp.upx8.com/api.php?content=风景',
'https://api.oick.cn/random/api.php',
'https://www.dmoe.cc/random.php',
]

// 缓存管理
const CACHE_KEY = 'banner_image_cache'
const CACHE_DURATION = 10 * 60 * 1000 // 10分钟

function getCachedImage() {
try {
  const cached = localStorage.getItem(CACHE_KEY)
  if (cached) {
    const { url, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp < CACHE_DURATION) {
      return url
    }
  }
} catch (e) {
  console.warn('获取缓存图片失败:', e)
}
return null
}

function setCachedImage(url) {
try {
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    url,
    timestamp: Date.now()
  }))
} catch (e) {
  console.warn('缓存图片失败:', e)
}
}

// 预加载图片
function preloadImage(url) {
return new Promise((resolve, reject) => {
  const img = new Image()
  const timeout = setTimeout(() => {
    reject(new Error('图片加载超时'))
  }, 8000) // 8秒超时

  img.onload = () => {
    clearTimeout(timeout)
    resolve(url)
  }

  img.onerror = () => {
    clearTimeout(timeout)
    reject(new Error('图片加载失败'))
  }

  img.src = url
})
}

// 尝试加载随机图片
async function loadRandomImage() {
// 先检查缓存
const cachedUrl = getCachedImage()
if (cachedUrl) {
  try {
    await preloadImage(cachedUrl)
    return cachedUrl
  } catch (e) {
    console.warn('缓存图片无效，尝试获取新图片')
  }
}

// 尝试各个API
for (const api of imageAPIs) {
  try {
    console.log(`正在尝试加载图片: ${api}`)
    const imageUrl = await preloadImage(api)
    setCachedImage(imageUrl)
    return imageUrl
  } catch (error) {
    console.warn(`API ${api} 加载失败:`, error.message)
    continue
  }
}

throw new Error('所有图片源都无法加载')
}

// 应用背景图片
function applyBackgroundImage(url) {
const banner = document.querySelector('.vp-home-banner')
if (banner) {
  // 强制设置背景图片，覆盖主题样式
  banner.style.setProperty('background-image', `url(${url})`, 'important')
  banner.style.setProperty('background-size', 'cover', 'important')
  banner.style.setProperty('background-position', 'center', 'important')
  banner.style.setProperty('background-repeat', 'no-repeat', 'important')

  // 添加类名来隐藏渐变层
  banner.classList.add('has-image')

  // 添加淡入动画
  setTimeout(() => {
    banner.classList.add('image-loaded')
  }, 50)
}
}

// 显示/隐藏加载指示器
function toggleLoading(show = true) {
const banner = document.querySelector('.vp-home-banner')
if (!banner) return

let indicator = banner.querySelector('.banner-loading')

if (show && !indicator) {
  indicator = document.createElement('div')
  indicator.className = 'banner-loading'
  indicator.innerHTML = `
    <div class="loading-spinner"></div>
    <span>加载随机背景中...</span>
  `
  banner.appendChild(indicator)
} else if (!show && indicator) {
  indicator.style.opacity = '0'
  setTimeout(() => {
    indicator.remove()
  }, 300)
}
}

// 强制重置banner背景
function resetBannerBackground() {
const banner = document.querySelector('.vp-home-banner')
if (banner) {
  // 立即清除主题设置的背景
  banner.style.setProperty('background-image', 'none', 'important')
  banner.style.setProperty('background-color', 'transparent', 'important')
  banner.classList.remove('has-image')
  console.log('✅ Banner背景已重置，渐变背景应该可见')
}
}

// 主逻辑
onMounted(async () => {
await nextTick()

// 立即重置背景，确保渐变可见
resetBannerBackground()

// 检查渐变是否可见
setTimeout(() => {
  const banner = document.querySelector('.vp-home-banner')
  if (banner) {
    const beforeStyles = window.getComputedStyle(banner, '::before')
    console.log('🎨 渐变背景状态:', {
      display: beforeStyles.display,
      opacity: beforeStyles.opacity,
      background: beforeStyles.background
    })
  }
}, 100)

// 延迟后开始加载随机图片
setTimeout(async () => {
  toggleLoading(true)

  try {
    const imageUrl = await loadRandomImage()
    console.log('🖼️ 背景图片加载成功:', imageUrl)

    // 平滑过渡到新背景
    setTimeout(() => {
      applyBackgroundImage(imageUrl)
      toggleLoading(false)
    }, 500)

  } catch (error) {
    console.warn('❌ 随机图片加载失败，继续使用渐变背景:', error.message)
    toggleLoading(false)

    // 确保渐变背景保持可见
    resetBannerBackground()
  }
}, 1500) // 给渐变背景更多展示时间
})
</script> -->
