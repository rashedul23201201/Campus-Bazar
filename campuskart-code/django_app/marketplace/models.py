"""
Marketplace models.

These are starter sketches — uncomment and migrate when you're ready to wire
real persistence into CampusKart.
"""
from django.db import models


# class University(models.Model):
#     name = models.CharField(max_length=120, unique=True)
#     domain = models.CharField(max_length=120, help_text="e.g. iitb.ac.in")
#
#     def __str__(self):
#         return self.name
#
#
# class Profile(models.Model):
#     user = models.OneToOneField("auth.User", on_delete=models.CASCADE)
#     university = models.ForeignKey(University, on_delete=models.PROTECT)
#     verified = models.BooleanField(default=False)
#     phone = models.CharField(max_length=20, blank=True)
#
#     def __str__(self):
#         return self.user.get_full_name() or self.user.username
#
#
# class Listing(models.Model):
#     SALE = "sell"
#     RENT = "rent"
#     TYPE_CHOICES = [(SALE, "For sale"), (RENT, "For rent")]
#
#     title = models.CharField(max_length=120)
#     description = models.TextField()
#     category = models.CharField(max_length=60)
#     listing_type = models.CharField(max_length=8, choices=TYPE_CHOICES, default=SALE)
#     price = models.PositiveIntegerField()
#     rent_unit = models.CharField(max_length=10, blank=True)
#     image = models.ImageField(upload_to="listings/", blank=True, null=True)
#     location = models.CharField(max_length=80)
#     seller = models.ForeignKey("auth.User", on_delete=models.CASCADE, related_name="listings")
#     created_at = models.DateTimeField(auto_now_add=True)
#
#     def __str__(self):
#         return self.title
#
#
# class EmergencyRequest(models.Model):
#     URGENCY_CHOICES = [("high", "High"), ("medium", "Medium"), ("low", "Low")]
#     student = models.ForeignKey("auth.User", on_delete=models.CASCADE)
#     item = models.CharField(max_length=120)
#     note = models.TextField()
#     urgency = models.CharField(max_length=8, choices=URGENCY_CHOICES)
#     location = models.CharField(max_length=80)
#     created_at = models.DateTimeField(auto_now_add=True)
#     resolved = models.BooleanField(default=False)
