<script setup>
const advantages = [
  {
    icon: '👩‍🏫',
    title: 'Профессиональные педагоги',
    description: 'Опытные преподаватели с педагогическим образованием и победами в международных конкурсах'
  },
  {
    icon: '💃',
    title: 'Разные уровни подготовки',
    description: 'Занятия для начинающих и продолжающих, индивидуальный подход к каждому'
  },
  {
    icon: '🏆',
    title: 'Участие в конкурсах',
    description: 'Возможность выступать на региональных и международных фестивалях'
  },
  {
    icon: '❤️',
    title: 'Дружеская атмосфера',
    description: 'Отсутствие критики и давления, поддержка на каждом занятии'
  },
  {
    icon: '👗',
    title: 'Для любого телосложения',
    description: 'Мы принимаем всех, независимо от возраста, веса и уровня подготовки'
  },
  {
    icon: '🏛️',
    title: 'Современный зал',
    description: 'Профессиональное покрытие, зеркала и всё необходимое оборудование'
  }
]
</script>

<template>
    <section class="advantages">
        <div class="container">
            <h2 class="section-title">Наши преимущества</h2>
            <p class="section-subtitle">Почему выбирают именно нашу студию</p>
            
            <div class="advantages-grid">
                <div 
                    v-for="(item, index) in advantages" 
                    :key="index"
                    class="advantage-card"
                    :style="{ '--delay': index * 0.1 + 's' }"
                >
                    <div class="advantage-icon">{{ item.icon }}</div>
                    <h3 class="advantage-title">{{ item.title }}</h3>
                    <p class="advantage-description">{{ item.description }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.advantages {
    margin: 80px 0;
    padding: 40px 0;
    background: linear-gradient(to bottom, rgba(248, 244, 233, 0.5) 0%, rgba(255, 255, 255, 1) 100%);
    
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }
    
    .section-title {
        text-align: center;
        font-size: 2.2rem;
        color: #4a6b57;
        margin-bottom: 10px;
        position: relative;
        
        &:after {
            content: "";
            display: block;
            width: 80px;
            height: 3px;
            background: linear-gradient(to right, #6b8e7d, #a8c0b0);
            margin: 15px auto 30px;
            border-radius: 3px;
        }
    }
    
    .section-subtitle {
        text-align: center;
        font-size: 1.2rem;
        color: #6b8e7d;
        margin-bottom: 40px;
        font-weight: 500;
    }
    
    .advantages-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
    }
    
    .advantage-card {
        background: white;
        border-radius: 15px;
        padding: 30px;
        box-shadow: 0 5px 15px rgba(107, 142, 125, 0.1);
        border: 1px solid rgba(107, 142, 125, 0.1);
        transition: all 0.5s ease;
        opacity: 0;
        transform: translateY(20px);
        animation: fadeInUp 0.6s ease forwards;
        animation-delay: var(--delay);
        
        &:hover {
            transform: translateY(-5px) !important;
            box-shadow: 0 10px 25px rgba(107, 142, 125, 0.15);
        }
    }
    
    .advantage-icon {
        font-size: 3rem;
        margin-bottom: 20px;
        color: #6b8e7d;
        transition: transform 0.3s ease;
    }
    
    .advantage-title {
        color: #4a6b57;
        font-size: 1.3rem;
        margin-bottom: 15px;
        font-weight: 600;
    }
    
    .advantage-description {
        color: #5a6d63;
        line-height: 1.6;
        font-size: 1rem;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @media (max-width: 768px) {
        .advantages {
            margin: 60px 0;
            padding: 30px 0;
        }
        
        .section-title {
            font-size: 1.8rem;
        }
        
        .advantages-grid {
            grid-template-columns: 1fr;
            gap: 20px;
        }
        
        .advantage-card {
            padding: 25px;
        }
    }
}
</style>