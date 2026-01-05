from django.db import models


class Owner(models.Model):
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=120)
    franchise_name = models.CharField(max_length=120, blank=True)
    password = models.CharField(max_length=128)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} <{self.email}>"


class Franchise(models.Model):
    name = models.CharField(max_length=120)

    def __str__(self):
        return self.name


class Player(models.Model):
    name = models.CharField(max_length=140)
    country = models.CharField(max_length=100)

    # Stats
    runs = models.IntegerField(default=0)
    wickets = models.IntegerField(default=0)

    # Role → "Batsman", "Bowler", "All-rounder"
    role = models.CharField(max_length=50)

    def __str__(self):
        return self.name


class Favourite(models.Model):
    owner = models.ForeignKey(Owner, on_delete=models.CASCADE, related_name="favourites")
    player = models.ForeignKey(Player, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("owner", "player")

    def __str__(self):
        return f"{self.owner.email} - {self.player.name}"
