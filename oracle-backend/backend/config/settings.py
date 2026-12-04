"""
Django settings for config project.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/topics/settings/

For the full list of settings and their values, see
https://docs.djangoproject.com/en/6.1/ref/settings/
"""

from pathlib import Path

import environ

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# ---------------------------------------------------------------------------
# Environment variables
# ---------------------------------------------------------------------------
env = environ.Env(
    DEBUG=(bool, False),
)
# Reads a .env file placed at backend/.env (next to manage.py) if present.
# In Docker/production, real env vars passed by docker-compose take priority
# and .env doesn't need to exist at all.
environ.Env.read_env(BASE_DIR / ".env")

# SECURITY WARNING: keep the secret key used in production secret!
SECRET_KEY = env("DJANGO_SECRET_KEY", default="django-insecure-CHANGE-ME-IN-PRODUCTION")

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = env("DJANGO_DEBUG", default=True)

ALLOWED_HOSTS = env.list("DJANGO_ALLOWED_HOSTS", default=["localhost", "127.0.0.1"])

# ---------------------------------------------------------------------------
# Application definition
# ---------------------------------------------------------------------------
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # 3rd party
    'rest_framework',
    'corsheaders',
    # local
    'api',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# ---------------------------------------------------------------------------
# Database
# https://docs.djangoproject.com/en/6.1/ref/settings/#databases
#
# Points at PostgreSQL running directly on the Oracle Cloud host (not in
# Docker). DB_HOST should be:
#   - "host.docker.internal" when the backend runs in Docker (see Dockerfile /
#     docker-compose.yml, which map that hostname to the host gateway)
#   - "localhost" when running manage.py directly on the host during dev
# ---------------------------------------------------------------------------
# DB_SCHEMA is put first in the connection's search_path, so CREATE TABLE
# (i.e. `migrate` for your own apps) lands there by default. Django's own
# tables (auth, admin, sessions, contenttypes) already live in "public" and
# keep resolving correctly, since Postgres falls back through the rest of
# the search_path when a name isn't found in the first schema.
DB_SCHEMA = env('DB_SCHEMA', default='public')

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': env('DB_NAME', default='myappdb'),
        'USER': env('DB_USER', default='myappuser'),
        'PASSWORD': env('DB_PASSWORD', default=''),
        'HOST': env('DB_HOST', default='localhost'),
        'PORT': env('DB_PORT', default='5432'),
        'OPTIONS': (
            {'options': f'-c search_path={DB_SCHEMA},public'}
            if DB_SCHEMA != 'public'
            else {}
        ),
    }
}

# ---------------------------------------------------------------------------
# Password validation
# https://docs.djangoproject.com/en/6.1/ref/settings/#auth-password-validators
# ---------------------------------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# ---------------------------------------------------------------------------
# Internationalization
# https://docs.djangoproject.com/en/6.1/topics/i18n/
# ---------------------------------------------------------------------------
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# ---------------------------------------------------------------------------
# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/6.1/howto/static-files/
# ---------------------------------------------------------------------------
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STORAGES = {
    # Explicit default: Django doesn't fall back to its own built-in
    # default when STORAGES is overridden at all (needed below for
    # whitenoise) - without this, any ImageField/FileField .url/.save()
    # raises InvalidStorageError.
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

# ---------------------------------------------------------------------------
# Media (user-uploaded images: portfolio profile/project pictures via Django
# Admin). Served by Django itself at any traffic level this site sees (see
# config/urls.py) - nginx just proxies /media/ through like it does /static/
# (nginx/app.wuapp.app.conf), and a docker-compose volume keeps the files
# across container rebuilds (docker-compose.yml).
# ---------------------------------------------------------------------------
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Creates the api app's managed=False tables in the test database.
TEST_RUNNER = 'api.test_runner.UnmanagedModelTestRunner'

# ---------------------------------------------------------------------------
# Logging — send request errors (incl. 500 tracebacks) to stdout so they
# show up in `docker compose logs backend`, even with DEBUG=False.
# ---------------------------------------------------------------------------
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'formatters': {
        'verbose': {'format': '[{asctime}] {levelname} {name}: {message}', 'style': '{'},
    },
    'handlers': {
        'console': {'class': 'logging.StreamHandler', 'formatter': 'verbose'},
    },
    'root': {'handlers': ['console'], 'level': 'INFO'},
    'loggers': {
        'django.request': {'handlers': ['console'], 'level': 'ERROR', 'propagate': False},
    },
}

# ---------------------------------------------------------------------------
# Django REST Framework
# ---------------------------------------------------------------------------
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

# ---------------------------------------------------------------------------
# CORS
# The frontend calls the backend through the same Nginx/domain (same-origin,
# e.g. /api/... proxied to the backend container), so CORS mostly matters
# only for local dev where the frontend runs on a different port.
# ---------------------------------------------------------------------------
CORS_ALLOWED_ORIGINS = env.list('DJANGO_CORS_ALLOWED_ORIGINS', default=[
    'http://localhost:3000',
])

# Trust the same origins for CSRF (needed for admin/login POSTs through a proxy).
CSRF_TRUSTED_ORIGINS = env.list('DJANGO_CSRF_TRUSTED_ORIGINS', default=[])

# ---------------------------------------------------------------------------
# Security (only matters when DEBUG=False, i.e. production)
# ---------------------------------------------------------------------------
if not DEBUG:
    # nginx terminates TLS and proxies plain HTTP to the container; this
    # header (set by nginx: proxy_set_header X-Forwarded-Proto $scheme)
    # tells Django the original request was HTTPS.
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
    SECURE_SSL_REDIRECT = env.bool('DJANGO_SECURE_SSL_REDIRECT', default=False)
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True

# ---------------------------------------------------------------------------
# Stocks page: free Finnhub key (finnhub.io) for real-time US quotes.
# Optional - without it every quote comes from Yahoo, a few minutes behind.
# ---------------------------------------------------------------------------
FINNHUB_API_KEY = env('FINNHUB_API_KEY', default='')

# ---------------------------------------------------------------------------
# Stocks page price alerts: pushed to phones through ntfy (ntfy.sh). Each
# user picks their own topic on the Stocks page (table stock_notify), so
# alerts only reach the phone of whoever set them. NTFY_TOKEN is only for a
# protected/self-hosted server. SITE_URL is where tapping a notification goes.
# ---------------------------------------------------------------------------
NTFY_SERVER = env('NTFY_SERVER', default='https://ntfy.sh')
NTFY_TOKEN = env('NTFY_TOKEN', default='')
SITE_URL = env('SITE_URL', default='https://app.wuapp.app')
