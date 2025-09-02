<script setup>
// Можно добавить реактивные данные или логику при необходимости
</script>

<template>
    <section class="danceGeta">
        <div class="container">
            <h1 class="title">Студия танца и творчества <span class="highlight">"Джета"</span></h1>
            <div class="content">
                <p class="description">
                    Наша студия специализируется на преподавании восточного танца для детей и взрослых. Мы - единственная студия в г. Мытищи, кто работает с детьми от 7 лет по направлению восточный танец.
                </p>
                <p class="description">У нас можно заниматься как для себя, так и готовиться к выступлениям, принимать участие в танцевальных мероприятиях.</p>
                
                <div class="features">
                    <div class="feature-item">
                        <span class="feature-icon">👧</span>
                        <span>Детские группы</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">👩</span>
                        <span>Группы для взрослых</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">🏆</span>
                        <span>Участие в конкурсах</span>
                    </div>
                </div>
                
                <div class="values-section">
                    <h2 class="section-title">Наши принципы</h2>
                    <div class="values-grid">
                        <div class="value-card">
                            <div class="value-icon">🌿</div>
                            <h3>Комфортная атмосфера</h3>
                            <p>Дружелюбная обстановка, где каждый чувствует себя уверенно</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon">💪</div>
                            <h3>Безопасность</h3>
                            <p>Здоровьесберегающий подход и правильная техника</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon">❤️</div>
                            <h3>Поддержка</h3>
                            <p>Индивидуальный подход к каждому ученику</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon">👗</div>
                            <h3>Для всех</h3>
                            <p>Не важно, какой у вас уровень подготовки или тип фигуры</p>
                        </div>
                    </div>
                </div>
                
                <div class="about-section">
                    <h2 class="section-title">Наш руководитель</h2>
                    <div class="leader-card">
                        <div class="leader-photo">
                            <!-- Замените src на реальное фото -->
                            <img src="@/assets/images/GirlImg.jpg" alt="Соловьёва Евгения Александровна">
                        </div>
                        <div class="leader-info">
                            <div class="leader-header">
                                <div class="leader-badge">Основатель и руководитель</div>
                                <h3>Соловьёва Евгения Александровна</h3>
                                <p>Опыт работы с 2011 года</p>
                            </div>
                            <div class="leader-qualifications">
                                <div class="qualification-column">
                                    <div class="qualification-item">
                                        <span class="qual-icon">🎓</span>
                                        <span>Педагог-психолог</span>
                                    </div>
                                    <div class="qualification-item">
                                        <span class="qual-icon">💃</span>
                                        <span>Преподаватель belly dance</span>
                                    </div>
                                    <div class="qualification-item">
                                        <span class="qual-icon">🧘</span>
                                        <span>Инструктор по стретчингу</span>
                                    </div>
                                </div>
                                <div class="qualification-column">
                                    <div class="qualification-item">
                                        <span class="qual-icon">🏅</span>
                                        <span>Судья IAED</span>
                                    </div>
                                    <div class="qualification-item">
                                        <span class="qual-icon">👶</span>
                                        <span>Детский фитнес</span>
                                    </div>
                                    <div class="qualification-item">
                                        <span class="qual-icon">✨</span>
                                        <span>Body ballet</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="reviews-section">
                    <h2 class="section-title">Что говорят наши ученики</h2>
                    <div class="reviews-mosaic">
                        <div class="review-card primary-review">
                            <div class="review-text">"Моя дочь занимается уже 3 года и просто в восторге! За это время она раскрепостилась, стала увереннее в себе и даже выиграла несколько конкурсов!"</div>
                            <div class="review-author">- Анна К., мама ученицы</div>
                            <div class="review-rating">★★★★★</div>
                        </div>
                        
                        <div class="review-card secondary-review">
                            <div class="review-text">"Никогда не думала, что в 45 лет научусь так танцевать! Женя - потрясающий педагог, который умеет найти подход к каждому."</div>
                            <div class="review-author">- Ирина В.</div>
                            <div class="review-rating">★★★★★</div>
                        </div>
                        
                        <div class="review-card accent-review">
                            <div class="review-text">"Лучшая студия в городе! Атмосфера на занятиях просто волшебная, а результаты превосходят все ожидания."</div>
                            <div class="review-author">- Елена С.</div>
                            <div class="review-rating">★★★★★</div>
                        </div>
                        
                        <div class="review-card secondary-review">
                            <div class="review-text">"Привела дочку в 8 лет, теперь танцуем вместе! Спасибо за возможность проводить время с ребенком так здорово."</div>
                            <div class="review-author">- Ольга и Катя М.</div>
                            <div class="review-rating">★★★★☆</div>
                        </div>
                        
                        <div class="review-card primary-review">
                            <div class="review-text">"После первого занятия поняла - это мое! Профессиональный подход и душевная атмосфера - редкое сочетание."</div>
                            <div class="review-author">- Мария Т.</div>
                            <div class="review-rating">★★★★★</div>
                        </div>
                        
                        <div class="review-card accent-review">
                            <div class="review-text">"За 2 месяца занятий тело преобразилось, а главное - появилась грация и уверенность в себе. Рекомендую всем!"</div>
                            <div class="review-author">- Дарья П.</div>
                            <div class="review-rating">★★★★★</div>
                        </div>
                    </div>
                </div>
                
                <div class="cta-box">
                    <span class="cta-text">Готовы начать танцевать? 💃✨</span>
                    <a href="https://wa.me/79688782446" class="cta-button" target="_blank">Записаться на пробное занятие</a>
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss" scoped>
.danceGeta {
    margin: 50px 0;
    padding: 40px 0;
    color: #333;
    
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }
    
    .title {
        font-size: 2.5rem;
        text-align: center;
        margin-bottom: 30px;
        color: #4a6b57; /* Зеленый */
        text-shadow: 1px 1px 2px rgba(0,0,0,0.05);
        
        .highlight {
            color: #6b8e7d; /* Светло-зеленый */
            font-weight: 700;
        }
    }
    
    .content {
        background: rgba(255, 253, 245, 0.85);
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
        backdrop-filter: blur(5px);
        border: 1px solid rgba(107, 142, 125, 0.2);
    }
    
    .description {
        font-size: 1.1rem;
        line-height: 1.6;
        margin-bottom: 20px;
        color: #5a6d63;
        text-align: center;
    }
    
    .features {
        display: flex;
        justify-content: space-around;
        flex-wrap: wrap;
        margin: 40px 0;
        
        .feature-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 10px;
            padding: 20px;
            background: linear-gradient(145deg, rgba(107, 142, 125, 0.1) 0%, rgba(107, 142, 125, 0.15) 100%);
            border-radius: 15px;
            min-width: 180px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            border: 1px solid rgba(107, 142, 125, 0.1);
            
            &:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 15px rgba(0,0,0,0.1);
                background: linear-gradient(145deg, rgba(107, 142, 125, 0.15) 0%, rgba(107, 142, 125, 0.2) 100%);
            }
            
            .feature-icon {
                font-size: 2.5rem;
                margin-bottom: 15px;
                color: #6b8e7d;
            }
            
            span {
                font-weight: 500;
                color: #4a6b57;
            }
        }
    }
    
    .section-title {
        font-size: 1.8rem;
        color: #4a6b57;
        margin: 50px 0 30px;
        text-align: center;
        position: relative;
        
        &:after {
            content: "";
            display: block;
            width: 80px;
            height: 3px;
            background: linear-gradient(to right, #6b8e7d, #a8c0b0);
            margin: 15px auto;
            border-radius: 3px;
        }
    }
    
    .values-section {
        margin: 50px 0;
        
        .values-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
            margin-top: 30px;
            
            .value-card {
                background: rgba(255, 253, 245, 0.9);
                border-radius: 15px;
                padding: 25px;
                text-align: center;
                transition: all 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.05);
                border: 1px solid rgba(107, 142, 125, 0.15);
                
                &:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                    background: rgba(255, 253, 245, 1);
                }
                
                .value-icon {
                    font-size: 3rem;
                    margin-bottom: 15px;
                    display: inline-block;
                    color: #6b8e7d;
                }
                
                h3 {
                    color: #4a6b57;
                    margin-bottom: 10px;
                    font-size: 1.3rem;
                }
                
                p {
                    color: #5a6d63;
                    line-height: 1.5;
                }
            }
        }
    }
    
    .about-section {
        margin: 50px 0;
        
        .leader-card {
            display: flex;
            flex-wrap: wrap;
            background: linear-gradient(145deg, rgba(255, 253, 245, 0.95) 0%, rgba(250, 248, 240, 0.95) 100%);
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            border: 1px solid rgba(107, 142, 125, 0.2);
            
            .leader-photo {
                flex: 1;
                min-width: 300px;
                background: #f0f0e0;
                
                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }
            }
            
            .leader-info {
                flex: 2;
                min-width: 300px;
                padding: 20px;
                
                .leader-header {
                    background: linear-gradient(to right, #6b8e7d, #8ba888);
                    color: white;
                    padding: 25px;
                    margin: -20px -20px 20px -20px;
                    text-align: center;
                    
                    .leader-badge {
                        display: inline-block;
                        background: rgba(255,255,255,0.2);
                        padding: 5px 15px;
                        border-radius: 20px;
                        font-size: 0.9rem;
                        margin-bottom: 10px;
                    }
                    
                    h3 {
                        font-size: 1.5rem;
                        margin: 10px 0 5px;
                    }
                    
                    p {
                        opacity: 0.9;
                        font-size: 0.95rem;
                    }
                }
                
                .leader-qualifications {
                    display: flex;
                    flex-wrap: wrap;
                    
                    .qualification-column {
                        flex: 1;
                        min-width: 250px;
                        padding: 10px;
                    }
                    
                    .qualification-item {
                        display: flex;
                        align-items: center;
                        padding: 12px;
                        margin: 8px 0;
                        background: rgba(107, 142, 125, 0.05);
                        border-radius: 10px;
                        transition: all 0.3s ease;
                        
                        &:hover {
                            background: rgba(107, 142, 125, 0.1);
                            transform: translateX(5px);
                        }
                        
                        .qual-icon {
                            font-size: 1.5rem;
                            margin-right: 15px;
                            color: #6b8e7d;
                        }
                        
                        span {
                            color: #4a6b57;
                            font-weight: 500;
                        }
                    }
                }
            }
        }
    }
    
    .reviews-section {
        margin: 60px 0;
        
        .reviews-mosaic {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 30px;
            
            .review-card {
                padding: 25px;
                border-radius: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                transition: all 0.3s ease;
                background: rgba(255, 253, 245, 0.9);
                
                &:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                    background: rgba(255, 253, 245, 1);
                }
                
                .review-text {
                    font-style: italic;
                    line-height: 1.6;
                    margin-bottom: 15px;
                    font-size: 1.05rem;
                    color: #5a6d63;
                }
                
                .review-author {
                    font-weight: 600;
                    margin-bottom: 10px;
                    color: #4a6b57;
                }
                
                .review-rating {
                    color: #ffc107;
                    font-size: 1.1rem;
                }
            }
            
            .primary-review {
                border: 1px solid rgba(107, 142, 125, 0.3);
                border-left: 5px solid #6b8e7d;
            }
            
            .secondary-review {
                border: 1px solid rgba(139, 166, 147, 0.3);
                border-left: 5px solid #8ba888;
            }
            
            .accent-review {
                border: 1px solid rgba(91, 121, 106, 0.3);
                border-left: 5px solid #5b796a;
            }
        }
    }
    
    .cta-box {
        text-align: center;
        margin-top: 50px;
        
        .cta-text {
            display: block;
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 20px;
            color: #4a6b57;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(to right, #6b8e7d, #8ba888);
            color: white;
            border: none;
            padding: 15px 40px;
            font-size: 1.2rem;
            border-radius: 30px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(107, 142, 125, 0.3);
            
            &:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 20px rgba(107, 142, 125, 0.4);
                background: linear-gradient(to right, #8ba888, #a8c0b0);
            }
        }
    }
}

/* Адаптивность */
@media (max-width: 768px) {
    .danceGeta {
        padding: 30px 0;
        
        .title {
            font-size: 2rem;
        }
        
        .content {
            padding: 25px;
        }
        
        .features {
            flex-direction: column;
            align-items: center;
            
            .feature-item {
                width: 100%;
                margin-bottom: 15px;
            }
        }
        
        .values-grid {
            grid-template-columns: 1fr !important;
        }
        
        .leader-card {
            flex-direction: column;
            
            .leader-photo {
                min-height: 300px;
            }
        }
        
        .cta-button {
            width: 100%;
            padding: 15px !important;
        }
    }
}
</style>