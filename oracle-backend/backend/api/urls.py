from django.urls import path

from . import views

urlpatterns = [
    path('health/', views.health_check, name='health-check'),
    path('whoami/', views.whoami, name='whoami'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('stocks/', views.stock_list, name='stock-list'),
    path('stocks/search/', views.stock_search, name='stock-search'),
    path('stocks/alerts/', views.alert_list, name='alert-list'),
    path('stocks/alerts/test/', views.alert_test, name='alert-test'),
    path('stocks/alerts/<int:pk>/', views.AlertDetailView.as_view(), name='alert-detail'),
    path('stocks/notify/', views.notify_settings, name='notify-settings'),
    path('stocks/chart/', views.stock_chart, name='stock-chart'),
    path('stocks/order/', views.stock_order, name='stock-order'),
    path('stocks/holdings/', views.holding_list, name='holding-list'),
    path('stocks/holdings/<int:pk>/', views.HoldingDetailView.as_view(), name='holding-detail'),
    path('stocks/<int:pk>/', views.StockDetailView.as_view(), name='stock-detail'),
    path('topics/', views.topic_list, name='topic-list'),
    path('topics/dates/', views.topic_dates, name='topic-dates'),
    path('topics/collect/', views.topics_collect, name='topic-collect'),
    path('topics/<int:pk>/', views.TopicDetailView.as_view(), name='topic-detail'),
    path('topics/<int:pk>/suggest/', views.topic_suggest, name='topic-suggest'),
    path('portfolio/profile/', views.ProfileDetailView.as_view(), name='portfolio-profile'),
    path('portfolio/stats/', views.StatListView.as_view(), name='portfolio-stats'),
    path('portfolio/skills/', views.SkillListView.as_view(), name='portfolio-skills'),
    path('portfolio/experience/', views.ExperienceListView.as_view(), name='portfolio-experience'),
    path('portfolio/projects/', views.ProjectListView.as_view(), name='portfolio-projects'),
    path('portfolio/social-links/', views.SocialLinkListView.as_view(), name='portfolio-social-links'),
]
