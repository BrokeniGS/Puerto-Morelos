from flask import Flask, render_template, request, jsonify
import json
from datetime import datetime

app = Flask(__name__)

# Base de datos simulada en memoria (Lista para migrar a SQLite/PostgreSQL/MySQL más adelante)
USUARIOS_DB = [
    {
        "email": "demo@puertomorelos.com",
        "nombre": "Usuario Demo",
        "password": "password123" # En producción, siempre usar hashing (ej. Werkzeug o bcrypt)
    }
]

MENSAJES_CONTACTO = []

@app.route('/')
def inicio():
    """Ruta principal que renderiza el sitio web de Puerto Morelos."""
    return render_template('index.html')

@app.route('/api/registro', methods=['POST'])
def registro_api():
    """API para registrar nuevos usuarios."""
    try:
        data = request.get_json()
        nombre = data.get('nombre')
        email = data.get('email')
        password = data.get('password')

        if not nombre or not email or not password:
            return jsonify({"success": False, "message": "Todos los campos son obligatorios."}), 400

        # Validar si el usuario ya existe
        usuario_existente = next((u for u in USUARIOS_DB if u['email'] == email), None)
        if usuario_existente:
            return jsonify({"success": False, "message": "El correo electrónico ya está registrado."}), 400

        # Guardar en nuestra base de datos simulada
        nuevo_usuario = {
            "nombre": nombre,
            "email": email,
            "password": password,
            "fecha_registro": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        USUARIOS_DB.append(nuevo_usuario)

        return jsonify({
            "success": True, 
            "message": "¡Cuenta creada con éxito! Ahora puedes iniciar sesión."
        }), 201

    except Exception as e:
        return jsonify({"success": False, "message": f"Error en el servidor: {str(e)}"}), 500

@app.route('/api/login', methods=['POST'])
def login_api():
    """API para el inicio de sesión de usuarios."""
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({"success": False, "message": "Campos incompletos."}), 400

        # Buscar usuario
        usuario = next((u for u in USUARIOS_DB if u['email'] == email and u['password'] == password), None)
        
        if usuario:
            return jsonify({
                "success": True, 
                "message": f"¡Bienvenido de vuelta, {usuario['nombre']}!",
                "user": {"nombre": usuario['nombre'], "email": usuario['email']}
            }), 200
        else:
            return jsonify({"success": False, "message": "Credenciales incorrectas. Intenta de nuevo."}), 401

    except Exception as e:
        return jsonify({"success": False, "message": f"Error en el servidor: {str(e)}"}), 500

@app.route('/api/contacto', methods=['POST'])
def contacto_api():
    """API para recibir los correos del boletín de suscripción o mensajes de contacto."""
    try:
        data = request.get_json()
        email = data.get('email')

        if not email:
            return jsonify({"success": False, "message": "El correo electrónico es requerido."}), 400

        # Almacenar en memoria
        nuevo_contacto = {
            "email": email,
            "fecha": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        MENSAJES_CONTACTO.append(nuevo_contacto)

        return jsonify({
            "success": True, 
            "message": "¡Gracias por suscribirte! Te enviaremos las mejores guías pronto."
        }), 200

    except Exception as e:
        return jsonify({"success": False, "message": f"Error al procesar la suscripción: {str(e)}"}), 500

@app.route('/api/reporte/usuarios', methods=['GET'])
def reporte_usuarios():
    """Ruta administrativa para obtener un reporte del estado de usuarios registrados."""
    # Estructura preparada para el módulo de reportes posterior
    return jsonify({
        "total_usuarios": len(USUARIOS_DB),
        "usuarios": [{"nombre": u["nombre"], "email": u["email"], "fecha": u.get("fecha_registro", "N/A")} for u in USUARIOS_DB]
    })

@app.route('/api/reporte/contactos', methods=['GET'])
def reporte_contactos():
    """Ruta administrativa para obtener un reporte de contactos / suscritos."""
    return jsonify({
        "total_suscritos": len(MENSAJES_CONTACTO),
        "contactos": MENSAJES_CONTACTO
    })

if __name__ == '__main__':
    # Habilitamos el modo debug para facilitar el desarrollo local
    app.run(debug=True, port=5000)