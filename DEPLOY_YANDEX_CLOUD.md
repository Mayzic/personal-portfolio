# Деплой в Yandex Cloud Object Storage

## 📦 Подготовка к деплою

Сайт уже собран в статичном виде в папке `dist/`. Все файлы готовы для загрузки в Object Storage.

## 🚀 Инструкция по деплою

### 1. Создайте бакет в Yandex Cloud

1. Перейдите в консоль Yandex Cloud
2. Откройте сервис **Object Storage**
3. Создайте новый бакет:
   - **Название**: `portfolio-site` (или любое другое)
   - **Тип доступа**: **Публичный**
   - **Класс хранения**: **Стандартный**
   - **Настройки**: Включите **Статическое размещение сайтов**

### 2. Загрузите файлы

**Способ 1: Через консоль (для небольших сайтов)**
1. Откройте созданный бакет
2. Нажмите **"Загрузить"**
3. Выберите все файлы из папки `dist/`
4. Дождитесь завершения загрузки

**Способ 2: Через AWS CLI (рекомендуется)**

```bash
# Установка AWS CLI
brew install awscli  # или pip install awscli

# Настройка AWS CLI для Yandex Cloud
aws configure
# AWS Access Key ID: ваш_key_id
# AWS Secret Access Key: ваш_secret_key
# Default region name: ru-central1

# Загрузка файлов
aws s3 sync ./dist/ s3://your-bucket-name --delete --endpoint-url=https://storage.yandexcloud.net
```

### 3. Настройте статический сайт

1. В настройках бакета перейдите в **"Сайт"**
2. Включите **"Статическое размещение сайтов"**
3. **Индексный документ**: `index.html`
4. **Документ об ошибке**: `index.html` (для React Router)

### 4. Получите URL сайта

После настройки сайт будет доступен по адресу:
```
https://your-bucket-name.storage.yandexcloud.net
```

Или через кастомный домен (если настроили):
```
https://your-domain.com
```

## 📁 Структура файлов в dist/

```
dist/
├── index.html              # Главный HTML файл
├── assets/                 # Оптимизированные CSS и JS
│   ├── index-DBMA9jRu.css  # Стили
│   └── index-CLD3-kai.js   # JavaScript
├── photos/                 # Все фотографии
│   ├── alfa-ctf-1.webp
│   ├── placetomess-demo.webp
│   └── ...
├── photo.jpg               # Ваше фото
├── favicon.svg             # Иконка сайта
└── ...                     # Другие статичные файлы
```

## 🔧 Оптимизация

- Все изображения в формате WebP (кроме photo.jpg)
- CSS и JS файлы сжаты и оптимизированы
- Правильные MIME типы для всех файлов
- Поддержка относительных путей для любого домена

## 🚀 Автоматический деплой (опционально)

Можно настроить GitHub Actions для автоматического деплоя:

```yaml
name: Deploy to Yandex Cloud
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy to Yandex Cloud
        run: |
          aws s3 sync ./dist/ s3://your-bucket-name --delete --endpoint-url=https://storage.yandexcloud.net
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

## ✅ Проверка

После деплоя проверьте:
1. Главная страница загружается корректно
2. Все ссылки работают
3. Фотографии отображаются
4. Демо-скриншот PlaceToMess открывается
5. Мобильная версия работает

## 🎯 Результат

Ваш сайт будет полностью статичным, быстрым и доступным по всему миру через CDN Yandex Cloud!
