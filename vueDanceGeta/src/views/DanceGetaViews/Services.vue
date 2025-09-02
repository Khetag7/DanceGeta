<script setup>
// Можно добавить реактивные данные или логику при необходимости
</script>

<template>
    <section class="services">
        <div class="container">
            <h2 class="section-title">Наши услуги</h2>
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-icon">💃</div>
                    <h3>Восточный танец для взрослых</h3>
                    <p>Групповые занятия для женщин любого возраста и уровня подготовки. Развитие пластики, грации и женственности.</p>
                    <ul class="service-features">
                        <li>Группы для начинающих и продолжающих</li>
                        <li>Постановка танцевальных номеров</li>
                        <li>Подготовка к выступлениям</li>
                    </ul>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">👧</div>
                    <h3>Восточный танец для детей</h3>
                    <p>Уникальные программы для девочек от 7 лет. Развитие координации, музыкальности и уверенности в себе.</p>
                    <ul class="service-features">
                        <li>Игровая форма обучения</li>
                        <li>Участие в конкурсах</li>
                        <li>Гармоничное физическое развитие</li>
                    </ul>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🌟</div>
                    <h3>Индивидуальные занятия</h3>
                    <p>Персональный подход для достижения ваших целей в максимально короткие сроки.</p>
                    <ul class="service-features">
                        <li>Составление индивидуальной программы</li>
                        <li>Гибкий график занятий</li>
                        <li>Подготовка к специальным событиям</li>
                    </ul>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🏛️</div>
                    <h3>Аренда зала</h3>
                    <p>Современный оборудованный зал для репетиций, тренировок и фотосессий.</p>
                    <ul class="service-features">
                        <li>Профессиональное покрытие</li>
                        <li>Зеркала и хореографический станок</li>
                        <li>Доступная стоимость</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.services {
    margin: 80px 0;
    padding: 0;
    
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }
    
    .section-title {
        font-size: 2rem;
        color: #4a6b57;
        margin-bottom: 50px;
        text-align: center;
        position: relative;
        font-weight: 600;
        
        &:after {
            content: "";
            display: block;
            width: 60px;
            height: 3px;
            background: #6b8e7d;
            margin: 15px auto 0;
            border-radius: 3px;
        }
    }
    
    .services-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 30px;
    }
    
    .service-card {
        background: white;
        border-radius: 12px;
        padding: 30px;
        box-shadow: 0 5px 15px rgba(107, 142, 125, 0.1);
        border: 1px solid rgba(107, 142, 125, 0.1);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        
        &:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(107, 142, 125, 0.15);
            
            &:before {
                opacity: 0.1;
            }
        }
        
        &:before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: #6b8e7d;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .service-icon {
            font-size: 2.8rem;
            margin-bottom: 20px;
            color: #6b8e7d;
            opacity: 0.8;
        }
        
        h3 {
            color: #4a6b57;
            margin-bottom: 15px;
            font-size: 1.4rem;
            font-weight: 600;
        }
        
        p {
            color: #5a6d63;
            line-height: 1.6;
            margin-bottom: 20px;
            font-size: 1rem;
        }
        
        .service-features {
            list-style-type: none;
            padding: 0;
            margin-top: 25px;
            
            li {
                padding: 8px 0;
                padding-left: 30px;
                position: relative;
                color: #5a6d63;
                font-size: 0.95rem;
                
                &:before {
                    content: "";
                    position: absolute;
                    left: 10px;
                    top: 15px;
                    width: 8px;
                    height: 8px;
                    background: #6b8e7d;
                    border-radius: 50%;
                }
                
                &:not(:last-child) {
                    border-bottom: 1px dashed rgba(107, 142, 125, 0.2);
                }
            }
        }
    }
}

/* Адаптивность */
@media (max-width: 768px) {
    .services {
        margin: 60px 0;
        
        .section-title {
            font-size: 1.8rem;
            margin-bottom: 30px;
        }
        
        .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
        }
        
        .service-card {
            padding: 25px;
        }
    }
}
</style>