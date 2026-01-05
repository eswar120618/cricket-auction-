from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.hashers import make_password, check_password

from .models import Owner, Player, Franchise, Favourite
from .serializers import OwnerSerializer, PlayerSerializer, FranchiseSerializer, FavouriteSerializer


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions


User = get_user_model()


# -------------------------
# ADMIN LOGIN
# -------------------------
@api_view(["POST"])
def admin_login(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({"detail": "email and password required"}, status=400)

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({"detail": "invalid credentials"}, status=401)

    user = authenticate(request, username=user.username, password=password)
    if user and (user.is_staff or user.is_superuser):
        return Response({"ok": True})

    return Response({"detail": "invalid credentials"}, status=401)


# -------------------------
# OWNERS CRUD
# -------------------------
@api_view(["GET", "POST"])
def owners_list_create(request):
    if request.method == "GET":
        owners = Owner.objects.all()
        return Response(OwnerSerializer(owners, many=True).data)

    # POST
    data = request.data.copy()
    if "password" in data:
        data["password"] = make_password(data["password"])

    serializer = OwnerSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        out = serializer.data
        out.pop("password", None)
        return Response(out, status=201)

    return Response(serializer.errors, status=400)


@api_view(["PUT", "DELETE"])
def owners_detail(request, pk):
    owner = get_object_or_404(Owner, pk=pk)

    if request.method == "PUT":
        data = request.data.copy()
        if "password" in data and data["password"]:
            data["password"] = make_password(data["password"])

        serializer = OwnerSerializer(owner, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            out = serializer.data
            out.pop("password", None)
            return Response(out)

        return Response(serializer.errors, status=400)

    owner.delete()
    return Response(status=204)


# -------------------------
# OWNER LOGIN
# -------------------------
@api_view(["POST"])
def owner_login(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({"detail": "email and password required"}, status=400)

    try:
        owner = Owner.objects.get(email=email)
    except Owner.DoesNotExist:
        return Response({"detail": "invalid credentials"}, status=401)

    if check_password(password, owner.password):
        return Response({
            "ok": True,
            "owner_id": owner.id,
            "name": owner.name
        })

    return Response({"detail": "invalid credentials"}, status=401)


# -------------------------
# PLAYERS CRUD
# -------------------------
@api_view(["GET", "POST"])
def players_list_create(request):
    if request.method == "GET":
        players = Player.objects.filter(role="batsman")  # FIXED
        return Response(PlayerSerializer(players, many=True).data)

    serializer = PlayerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)




class PlayerListAll(APIView):
    def get(self, request):
        players = Player.objects.all()
        serializer = PlayerSerializer(players, many=True)
        return Response(serializer.data)




@api_view(["PUT", "DELETE"])
def players_detail(request, pk):
    player = get_object_or_404(Player, pk=pk)

    if request.method == "PUT":
        serializer = PlayerSerializer(player, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    player.delete()
    return Response(status=204)


# -------------------------
# BOWLERS – CRUD
# -------------------------
@api_view(["GET", "POST"])
def bowlers_list_create(request):
    if request.method == "GET":
        bowlers = Player.objects.filter(role="bowler")  # FIXED
        return Response(PlayerSerializer(bowlers, many=True).data)

    data = request.data.copy()
    data["role"] = "bowler"   # FIXED
    data["runs"] = 0

    serializer = PlayerSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


@api_view(["PUT", "DELETE"])
def bowlers_detail(request, pk):
    bowler = get_object_or_404(Player, pk=pk, role="bowler")  # FIXED

    if request.method == "PUT":
        data = request.data.copy()
        data["role"] = "bowler"  # FIXED
        data["runs"] = 0

        serializer = PlayerSerializer(bowler, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    bowler.delete()
    return Response(status=204)



@api_view(["GET", "POST"])
def allrounders_list_create(request):
    if request.method == "GET":
        ar = Player.objects.filter(role="allrounder")
        return Response(PlayerSerializer(ar, many=True).data)

    data = request.data.copy()
    data["role"] = "allrounder"   # FIXED role

    serializer = PlayerSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)







@api_view(["PUT", "DELETE"])
def allrounders_detail(request, pk):
    ar = get_object_or_404(Player, pk=pk, role="allrounder")

    if request.method == "PUT":
        data = request.data.copy()
        data["role"] = "allrounder"

        serializer = PlayerSerializer(ar, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=200)

        return Response(serializer.errors, status=400)

    ar.delete()
    return Response({"message": "deleted"}, status=200)








class BatsmanList(APIView):
    def get(self, request):
        players = Player.objects.filter(role="batsman")
        serializer = PlayerSerializer(players, many=True)
        return Response(serializer.data)


class BowlerList(APIView):
    def get(self, request):
        players = Player.objects.filter(role="bowler")
        serializer = PlayerSerializer(players, many=True)
        return Response(serializer.data)


class AllRounderList(APIView):
    def get(self, request):
        players = Player.objects.filter(role="allrounder")
        serializer = PlayerSerializer(players, many=True)
        return Response(serializer.data)


# ------------- FAVOURITES --------------

class FavouriteListCreate(APIView):
    def get(self, request):
        owner_id = request.query_params.get("owner_id")
        favs = Favourite.objects.filter(owner_id=owner_id)
        return Response(FavouriteSerializer(favs, many=True).data)

    def post(self, request):
        owner_id = request.data.get("owner_id")
        player_id = request.data.get("player_id")

        fav, created = Favourite.objects.get_or_create(
            owner_id=owner_id,
            player_id=player_id
        )

        if not created:
            return Response({"message": "Already in favourites"}, status=200)

        return Response({"message": "Added to favourites"}, status=201)


class FavouriteDelete(APIView):
    permission_classes = []

    def delete(self, request, fav_id):

        fav = Favourite.objects.filter(id=fav_id).first()
        if not fav:
            return Response({"error": "Not found"}, status=404)

        player_id = fav.player.id
        fav.delete()

        return Response({
            "message": "Removed",
            "player_id": player_id
        }, status=200)

