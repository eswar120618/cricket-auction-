from django.urls import path
from .views import (
    admin_login,
    owners_list_create,
    owners_detail,
    owner_login,

    # Admin players CRUD (only batsmen)
    players_list_create,
    players_detail,

    # Admin role-based pages
    bowlers_list_create,
    bowlers_detail,
    allrounders_list_create,
    allrounders_detail,

    # Owner filtering role APIs
    BatsmanList,
    BowlerList,
    AllRounderList,

    # Favourites
    FavouriteListCreate,
    FavouriteDelete,
)

urlpatterns = [
    # Admin login
    path("admin/login/", admin_login),

    # Owners CRUD
    path("owners/", owners_list_create),
    path("owners/<int:pk>/", owners_detail),
    path("owners/login/", owner_login),

    # ADMIN PLAYERS PAGE (ONLY Batsmen)
    path("players/", players_list_create),
    path("players/<int:pk>/", players_detail),

    # ADMIN Bowler Page
    path("bowlers/", bowlers_list_create),
    path("bowlers/<int:pk>/", bowlers_detail),

    # ADMIN All-rounders Page
    path("allrounders/", allrounders_list_create),
    path("allrounders/<int:pk>/", allrounders_detail),

    # OWNER filtering
    path("batsman/", BatsmanList.as_view()),
    path("bowler/", BowlerList.as_view()),
    path("allrounder/", AllRounderList.as_view()),

    # Favourites
    path("owner/favourites/", FavouriteListCreate.as_view()),
    path("owner/favourites/<int:fav_id>/", FavouriteDelete.as_view()),
]
