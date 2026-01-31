
from django.contrib import admin
from .models import SearchHistory

@admin.register(SearchHistory)
class SearchHistoryAdmin(admin.ModelAdmin):
    list_display = ('city', 'temperature', 'description', 'timestamp')
    search_fields = ('city',)
    list_filter = ('timestamp',)
