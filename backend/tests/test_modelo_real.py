from pathlib import Path

import pytest

from app.domain.modelos import Entrada, EntradaInvalida

RUTA = Path(__file__).resolve().parent.parent / "ml" / "modelo.joblib"

# Si todavía no entrenas, estas pruebas se saltan en lugar de fallar
pytestmark = pytest.mark.skipif(not RUTA.exists(),
                                reason="Primero corre: python ml/entrenar.py")

DATOS = {"edad": 30, "ingreso": 15000, "deuda": 4000, "antiguedad": 5,
         "tipo_empleo": "Formal", "motivo": "ampliar mi negocio"}


@pytest.fixture
def modelo():
    from app.adapters.salida.modelo_sklearn import ModeloSklearn
    return ModeloSklearn(RUTA)


def test_responde_una_etiqueta_conocida(modelo):
    p = modelo.predecir(Entrada(DATOS))
    assert p.etiqueta in modelo.info().etiquetas
    assert 0 <= p.confianza <= 1


def test_acepta_categoria_sin_importar_mayusculas(modelo):
    p = modelo.predecir(Entrada({**DATOS, "tipo_empleo": " formal "}))
    assert p.etiqueta in modelo.info().etiquetas


def test_rechaza_categoria_desconocida(modelo):
    with pytest.raises(EntradaInvalida):
        modelo.predecir(Entrada({**DATOS, "tipo_empleo": "Astronauta"}))


def test_rechaza_texto_en_numero(modelo):
    with pytest.raises(EntradaInvalida):
        modelo.predecir(Entrada({**DATOS, "edad": "treinta"}))