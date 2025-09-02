<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : 'auto'
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = 'auto'
}
</script>

<template>
  <header>
    <div class="container container-flex">
      <div class="header__logo">
        <RouterLink to="/" @click="closeMenu">
          <img src="@/assets/icons/logoDanceGeta.png" alt="Logo">
        </RouterLink>
      </div>
      
      <nav class="header__nav" :class="{ 'mobile-visible': isMenuOpen }">
        <ul class="header__nav-list">
          <RouterLink to="/" @click="closeMenu">
            <li>Главная</li>
          </RouterLink>
          <RouterLink to="/about" @click="closeMenu">
            <li>О нас</li>
          </RouterLink>
          <RouterLink to="/services" @click="closeMenu">
            <li>Услуги</li>
          </RouterLink>
          <RouterLink to="/advantages" @click="closeMenu">
            <li>Преимущества</li>
          </RouterLink>
        </ul>
        
        <div class="mobile-contacts" v-if="isMenuOpen">
          <a href="tel:+79688782426" class="mobile-phone">8 (968) 878-24-26</a>
          <span class="mobile-call-text">Позвоните нам</span>
        </div>
      </nav>
      
      <div class="header__contacts">
        <a href="tel:+79688782426">8 (968) 878-24-26</a>
        <span>Позвоните нам</span>
      </div>
      
      <div class="header__burger-mobile" @click="toggleMenu" :class="{ 'open': isMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
    
    <div class="mobile-menu-overlay" v-if="isMenuOpen" @click="closeMenu"></div>
  </header>
</template>

<style lang="scss" scoped>
header {
  position: relative;
}

.header__logo {
  transform: translateY(-11px);
  z-index: 101;

  a {
    display: block;
  }
  
  img {
    display: block;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
}

.header__nav-list {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  
  li {
    color: #FFF8F0;
    font-size: 17px;
    font-weight: 500;
    padding: 10px;
    background-color: #9fdba7;
    border-radius: 12px;
    border: 2px solid #8ccf8f;
    box-shadow: 0 4px 6px rgba(102, 187, 106, 0.1);
    transition: all 0.3s ease;
    
    &:hover {
      background-color: #C8E6D0;
      border-color: #4CAF50;
      transform: translateY(-2px);
      box-shadow: 0 6px 8px rgba(102, 187, 106, 0.2);
    }
  }
}

.header__contacts {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  z-index: 101;
  
  a {
    color: #FFF8F0;
    font-size: 31px;
    font-weight: 500;
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    
    &:hover {
      color: #FFFFFF;
      text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
      transform: scale(1.02);
    }
  }
  
  span {
    color: #ffffff;
    font-size: 16px;
    font-weight: 400;
  }
}

.header__burger-mobile {
  display: none;
  width: 30px;
  height: 22px;
  position: relative;
  z-index: 101;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  span {
    display: block;
    position: absolute;
    height: 3px;
    width: 100%;
    background: #fff;
    border-radius: 3px;
    opacity: 1;
    left: 0;
    transform: rotate(0deg);
    transition: 0.25s ease-in-out;
    
    &:nth-child(1) {
      top: 0;
      transform-origin: left center;
    }
    
    &:nth-child(2) {
      top: 9px;
      transform-origin: left center;
    }
    
    &:nth-child(3) {
      top: 18px;
      transform-origin: left center;
    }
  }
  
  &.open {
    span {
      &:nth-child(1) {
        transform: rotate(45deg);
        top: -1px;
        left: 4px;
      }
      
      &:nth-child(2) {
        width: 0%;
        opacity: 0;
      }
      
      &:nth-child(3) {
        transform: rotate(-45deg);
        top: 20px;
        left: 4px;
      }
    }
  }
}

.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 1;
  backdrop-filter: blur(3px);
  transition: opacity 0.3s ease;
}

.mobile-contacts {
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  animation: fadeIn 0.5s ease;
  
  .mobile-phone {
    color: #FFF8F0;
    font-size: 24px;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.3s ease;
    
    &:hover {
      color: #FFFFFF;
      text-shadow: 0 0 8px rgba(255, 255, 255, 0.4);
    }
  }
  
  .mobile-call-text {
    color: #ffffff;
    font-size: 16px;
    opacity: 0.8;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 1000px) {
  .header__logo {
    transform: translate(0);
    z-index: 3;
    
    img {
      width: 112px;
      height: 70px;
    }
  }
  
  .header__nav {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 320px;
    height: 100vh;
    background-color: #4a6f4e;
    padding: 120px 30px 30px;
    transition: right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    z-index: 2;
    overflow-y: auto;
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    
    &.mobile-visible {
      right: 0;
    }
    
    .header__nav-list {
      flex-direction: column;
      gap: 25px;
      align-items: normal;
      
      li {
        width: 100%;
        text-align: center;
        padding: 15px;
        font-size: 18px;
        background-color: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        
        &:hover {
          background-color: rgba(255, 255, 255, 0.2);
        }
      }
    }
  }
  
  .header__contacts {
    display: none;
  }
  
  .header__burger-mobile {
    display: block;
  }
  
  .mobile-contacts {
    display: flex;
  }
}

@media (max-width: 480px) {
  .header__nav {
    width: 60%;
    padding: 100px 20px 20px;
    
    .header__nav-list li {
      padding: 12px;
      font-size: 16px;
    }
  }
  
  .mobile-contacts {
    margin-top: 20px;
    
    .mobile-phone {
      font-size: 20px;
    }
  }
}
</style>