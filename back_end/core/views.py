from django.shortcuts import render
from rest_framework import viewsets
from .models import Projeto
from .serializers import ProjetoSerializer


# Create your views here.

class ProjetoViewSet(viewsets.ModelViewSet):
    queryset = Projeto.objects.all()
    serializer_class = ProjetoSerializer


