<script setup>
const contacts = {
  phone: '+7 (968) 878-24-46',
  address: 'г. Мытищи, ул. Терешковой, 1а',
}

const socials = [
  { name: 'WhatsApp', url: 'https://wa.me/79688782446', icon: '📱' },
  { name: 'ВКонтакте', url: 'https://vk.com/id203410693', icon: '🔵' },
  { name: 'Instagram', url: 'https://instagram.com/getastudia', icon: '📸' }
]

const navLinks = [
  { name: 'Главная', url: '/' },
  { name: 'О нас', url: '/about' },
  { name: 'Услуги', url: '/services' },
  { name: 'Преимущества', url: '/advantages' }
]
</script>

<template>
    <footer class="site-footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col footer-about">
                    <h3 class="footer-title">Студия танца "Джета"</h3>
                    <p class="footer-text">Профессиональная студия восточного танца для детей и взрослых в Мытищах</p>
                    <div class="footer-socials">
                        <a 
                            v-for="social in socials" 
                            :key="social.name"
                            :href="social.url" 
                            target="_blank"
                            class="social-link"
                        >
                            <span class="social-icon">{{ social.icon }}</span>
                            {{ social.name }}
                        </a>
                    </div>
                </div>

                <div class="footer-col footer-nav">
                    <h3 class="footer-title">Навигация</h3>
                    <nav class="footer-menu">
                        <a 
                            v-for="link in navLinks" 
                            :key="link.name"
                            :href="link.url" 
                            class="nav-link"
                        >
                            {{ link.name }}
                        </a>
                    </nav>
                </div>

                <div class="footer-col footer-contacts">
                    <h3 class="footer-title">Контакты</h3>
                    <div class="contact-item">
                        <span class="contact-icon">📞</span>
                        <a :href="'tel:' + contacts.phone">{{ contacts.phone }}</a>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon">🏠</span>
                        <span>{{ contacts.address }}</span>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="copyright">© 2023 Студия танца "Джета". Все права защищены.</p>
                <p class="made-by">Сайт разработан с ❤️ для любителей танца</p>
            </div>
        </div>
    </footer>
</template>

<style lang="scss" scoped>
.site-footer {
    background: #4a6b57;
    color: #f8f8f8;
    padding: 50px 0 20px;
    font-size: 1rem;
    line-height: 1.6;

    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }

    .footer-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 40px;
        margin-bottom: 40px;
    }

    .footer-col {
        h3.footer-title {
            color: #f0f7f0;
            font-size: 1.3rem;
            margin-bottom: 20px;
            position: relative;
            padding-bottom: 10px;

            &:after {
                content: "";
                position: absolute;
                left: 0;
                bottom: 0;
                width: 50px;
                height: 2px;
                background: #a8c0b0;
            }
        }
    }

    .footer-about {
        .footer-text {
            margin-bottom: 20px;
            opacity: 0.9;
        }

        .footer-socials {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .social-link {
            display: inline-flex;
            align-items: center;
            color: #f8f8f8;
            text-decoration: none;
            transition: all 0.3s;
            padding: 8px 12px;
            border-radius: 6px;
            width: fit-content;

            &:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: translateX(5px);
            }

            .social-icon {
                margin-right: 10px;
                font-size: 1.2rem;
            }
        }
    }

    .footer-nav {
        .footer-menu {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 12px;
        }

        .nav-link {
            color: #f8f8f8;
            text-decoration: none;
            transition: all 0.3s;
            padding: 6px 0;
            position: relative;

            &:hover {
                color: #a8c0b0;
                
                &:after {
                    width: 100%;
                }
            }

            &:after {
                content: "";
                position: absolute;
                left: 0;
                bottom: 0;
                width: 0;
                height: 1px;
                background: #a8c0b0;
                transition: width 0.3s;
            }
        }
    }

    .footer-contacts {
        .contact-item {
            display: flex;
            align-items: center;
            margin-bottom: 15px;

            .contact-icon {
                margin-right: 12px;
                font-size: 1.2rem;
                opacity: 0.8;
            }

            a {
                color: #f8f8f8;
                text-decoration: none;
                transition: color 0.3s;

                &:hover {
                    color: #a8c0b0;
                    text-decoration: underline;
                }
            }
        }
    }

    .footer-bottom {
        border-top: 1px solid rgba(168, 192, 176, 0.3);
        padding-top: 20px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        font-size: 0.9rem;
        opacity: 0.8;

        .copyright {
            margin: 5px 0;
        }

        .made-by {
            margin: 5px 0;
        }
    }

    @media (max-width: 768px) {
        padding: 40px 0 20px;

        .footer-grid {
            grid-template-columns: 1fr;
            gap: 30px;
        }

        .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 10px;
        }
    }
}
</style>