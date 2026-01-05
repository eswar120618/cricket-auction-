from rest_framework import serializers
from .models import Owner, Player, Franchise, Favourite


class OwnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Owner
        fields = ["id", "email", "name", "franchise_name", "password"]
        extra_kwargs = {"password": {"write_only": True}}


class PlayerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Player
        fields = ["id", "name", "country", "runs", "wickets", "role"]
    


class FranchiseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Franchise
        fields = ["id", "name"]


class FavouriteSerializer(serializers.ModelSerializer):
    player = PlayerSerializer(read_only=True)

    class Meta:
        model = Favourite
        fields = "__all__"