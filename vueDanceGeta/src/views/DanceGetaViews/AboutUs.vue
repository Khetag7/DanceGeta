<script setup>
import { reactive } from 'vue'

const socials = reactive ([
    { name: 'WhatsApp', url: 'https://wa.me/79688782446', icon: '📲' },
    { name: 'Вконтакте', url: 'https://vk.com/id203410693', icon: '🔵' },
    { name: 'Instagram', url: 'https://instagram.com/getastudia', icon: '📸' }
]);
</script>

<template>
    <section class="aboutUs">
        <div class="container">
            <h2 class="title">О нас</h2>
            <p class="subtitle">Студия танца и творчества <span class="highlight">"Джета"</span></p>
            
            <div class="info-grid">
                <div class="info-card address">
                    <h3>🏢 Наш адрес</h3>
                    <p>г. Мытищи, ул. Терешковой, 1а</p>
                    <div class="map-container">
                        <iframe 
                            src="https://yandex.ru/map-widget/v1/?um=constructor%3Ae10b8d81256632a03069147135d0abdfbd7b2b480a0041115fbf48aa30754b4a&amp;source=constructor" 
                            style="width:100%; height:300px;" 
                            frameborder="0" 
                            loading="lazy" 
                            allowfullscreen 
                            class="map">
                        </iframe>
                    </div>
                    
                    <div class="about-content">
                        <h3 class="about-title">🌟 О нашей студии</h3>
                        <div class="about-text">
                            <p>Студия танца "Джета" - это студия танца и творчества для детей и женщин.</p>
                            
                            <p>Коллектив получил своё название в 2015 году. В этом же году мы начали свою активную танцевальную деятельность и выезжали на различные выступления (конкурсы, фестивали, мастер-классы).</p>
                            
                            <p>Ученицы студии являются лауреатами, дипломантами, призёрами региональных, российских и международных конкурсов.</p>
                        </div>
                    </div>
                </div>
                
                <div class="info-card contacts">
                    <h3>📞 Контакты</h3>
                    <a href="tel:+79688782446" class="contact-link">8 (968) 878-24-46</a>
                    <p>Наш WhatsApp</p>
                    
                    <div class="socials">
                        <h3>Мы в соцсетях:</h3>
                        <div class="social-links">
                            <a 
                                v-for="social in socials" 
                                :key="social.name"
                                :href="social.url" 
                                target="_blank"
                                class="social-link"
                            >
                                <span class="icon">{{ social.icon }}</span>
                                {{ social.name }}
                            </a>
                        </div>
                    </div>
                    
                    <div class="work-schedule">
                        <h3 class="schedule-title">⏰ График работы</h3>
                        <div class="schedule-grid">
                            <div class="day-time">
                                <span class="day">Понедельник</span>
                                <span class="time">10:00 - 21:30</span>
                            </div>
                            <div class="day-time">
                                <span class="day">Вторник</span>
                                <span class="time">10:00 - 21:30</span>
                            </div>
                            <div class="day-time">
                                <span class="day">Среда</span>
                                <span class="time">10:00 - 21:30</span>
                            </div>
                            <div class="day-time">
                                <span class="day">Четверг</span>
                                <span class="time">10:00 - 21:30</span>
                            </div>
                            <div class="day-time">
                                <span class="day">Пятница</span>
                                <span class="time">10:00 - 21:30</span>
                            </div>
                            <div class="day-time">
                                <span class="day">Суббота</span>
                                <span class="time">10:00 - 20:00</span>
                            </div>
                            <div class="day-time weekend">
                                <span class="day">Воскресенье</span>
                                <span class="time">Закрыто</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="features">
                <div class="feature">
                    <div class="feature-icon">🕺</div>
                    <p>Профессиональные преподаватели</p>
                </div>
                <div class="feature">
                    <div class="feature-icon">👯</div>
                    <p>Группы для детей и взрослых</p>
                </div>
                <div class="feature">
                    <div class="feature-icon">🏆</div>
                    <p>Участие в конкурсах</p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.aboutUs {
    margin: 50px 200px;
    padding: 40px 0;
    background-color: rgba(248, 244, 233, 0.2215686275);
    border-radius: 20px;
    color: #333;
    
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    } 
    
    .title {
        text-align: center;
        font-size: 2.2rem;
        color: #2e7d32;
        margin-bottom: 10px;
    }
    
    .subtitle {
        text-align: center;
        font-size: 1.3rem;
        margin-bottom: 40px;
        
        .highlight {
            color: #388e3c;
            font-weight: 600;
        }
    }
    
    .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        margin-bottom: 40px;
    }
    
    .info-card {
        background: white;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        
        h3 {
            color: #2e7d32;
            margin-bottom: 15px;
            font-size: 1.2rem;
        }
        
        p {
            margin-bottom: 15px;
            line-height: 1.5;
        }
    }
    
    .address {
        .map-container {
            margin-top: 15px;
            border-radius: 8px;
            overflow: hidden;
        }
        
        .map {
            width: 100%;
            height: 300px;
            border: none;
            display: block;
        }
        
        .about-content {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(46, 125, 50, 0.1);
            
            .about-title {
                color: #2e7d32;
                font-size: 1.3rem;
                margin-bottom: 15px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .about-text {
                color: #555;
                line-height: 1.6;
                
                p {
                    margin-bottom: 15px;
                }
            }
        }
    }
    
    .contact-link {
        display: block;
        color: #2e7d32;
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 10px;
        text-decoration: none;
        transition: color 0.3s;
        
        &:hover {
            color: #388e3c;
            text-decoration: underline;
        }
    }
    
    .socials {
        margin-top: 25px;
        
        h3 {
            margin-bottom: 15px;
        }
    }
    
    .social-links {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }
    
    .social-link {
        display: flex;
        align-items: center;
        padding: 10px 15px;
        background: #f0f7f0;
        border-radius: 8px;
        color: #2e7d32;
        text-decoration: none;
        transition: all 0.3s;
        
        &:hover {
            background: #e0efe0;
            transform: translateY(-2px);
        }
        
        .icon {
            margin-right: 10px;
            font-size: 1.2rem;
        }
    }
    
    .work-schedule {
        margin-top: 25px;
        
        .schedule-title {
            color: #2e7d32;
            margin-bottom: 15px;
            font-size: 1.2rem;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .schedule-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 8px;
            margin-top: 15px;
        }
        
        .day-time {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 15px;
            background: #f8f8f8;
            border-radius: 6px;
            transition: all 0.2s ease;
            
            &:hover {
                background: #f0f7f0;
            }
            
            &.weekend {
                background: #fff0f0;
                
                &:hover {
                    background: #ffe0e0;
                }
                
                .time {
                    color: #e53935;
                }
            }
            
            .day {
                font-weight: 500;
                color: #333;
            }
            
            .time {
                font-weight: 600;
                color: #2e7d32;
            }
        }
    }
    
    .features {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin-top: 40px;
    }
    
    .feature {
        text-align: center;
        padding: 25px 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        transition: transform 0.3s;
        
        &:hover {
            transform: translateY(-5px);
        }
        
        .feature-icon {
            font-size: 2.5rem;
            margin-bottom: 15px;
        }
        
        p {
            font-weight: 500;
            color: #2e7d32;
        }
    }
}

/* Медиа-запросы для адаптации */
@media (max-width: 1200px) {
    .aboutUs {
        margin: 50px 100px;
    }
}

@media (max-width: 992px) {
    .aboutUs {
        margin: 50px 50px;
        
        .features {
            grid-template-columns: repeat(2, 1fr);
        }
    }
}

@media (max-width: 768px) {
    .aboutUs {
        margin: 40px 20px;
        padding: 30px 0;
        
        .title {
            font-size: 1.8rem;
        }
        
        .subtitle {
            font-size: 1.1rem;
            margin-bottom: 30px;
        }
        
        .info-grid {
            grid-template-columns: 1fr;
            gap: 20px;
        }
        
        .info-card {
            padding: 20px;
        }
        
        .social-links {
            grid-template-columns: 1fr;
        }
        
        .features {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 30px;
        }
        
        .feature {
            padding: 20px 15px;
        }
    }
}

@media (max-width: 576px) {
    .aboutUs {
        margin: 30px 15px;
        padding: 25px 0;
        
        .title {
            font-size: 1.6rem;
        }
        
        .subtitle {
            font-size: 1rem;
        }
        
        .info-card {
            padding: 15px;
        }
        
        .map {
            height: 250px;
        }
        
        .work-schedule {
            .day-time {
                flex-direction: column;
                align-items: flex-start;
                gap: 5px;
                padding: 8px 10px;
                
                .time {
                    margin-left: 20px;
                }
            }
        }
    }
}

@media (max-width: 400px) {
    .aboutUs {
        margin: 20px 10px;
        
        .title {
            font-size: 1.4rem;
        }
        
        .contact-link {
            font-size: 1rem;
        }
    }
}
</style>