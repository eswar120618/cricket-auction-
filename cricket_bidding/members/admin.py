from django.contrib import admin
from .models import Owner, Player, Favourite

# -------- Owner Admin --------
@admin.register(Owner)
class OwnerAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "email", "franchise_name", "created_at")
    search_fields = ("name", "email", "franchise_name")


# -------- Player Admin --------
@admin.register(Player)
class PlayerAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "country", "runs", "wickets", "role")
    list_filter = ("role", "country")
    search_fields = ("name", "country", "role")


# -------- Favourite Admin --------
@admin.register(Favourite)
class FavouriteAdmin(admin.ModelAdmin):
    list_display = ("id", "owner", "player", "created_at")
    search_fields = ("owner__email", "player__name")
