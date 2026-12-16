FROM python:3.12-slim

# تثبيت libmagic والمكتبات المطلوبة
RUN apt-get update && apt-get install -y \
    libmagic1 \
    file \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# مجلد العمل
WORKDIR /app

# نسخ المتطلبات وتثبيتها
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# نسخ باقي الملفات
COPY . .

# تشغيل البوت
CMD ["python", "main.py"]
