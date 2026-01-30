# 🎮 Juego del Ahorcado

Un juego del ahorcado moderno e interactivo con interfaz elegante, animaciones fluidas y efectos visuales atractivos.

![Juego del Ahorcado](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## ✨ Características

- 🎨 **Interfaz Moderna**: Diseño glassmorphism con gradientes vibrantes
- 🎯 **Múltiples Categorías**: Palabras organizadas por temas (animales, países, profesiones, etc.)
- 💡 **Sistema de Pistas**: Obtén ayuda cuando la necesites
- 🏆 **Sistema de Puntuación**: Gana puntos por cada victoria y mantén tu récord
- ⌨️ **Teclado Virtual e Físico**: Juega con el mouse o tu teclado
- 🎉 **Animaciones y Efectos**: Emojis flotantes, transiciones suaves y feedback visual
- 📱 **Diseño Responsivo**: Juega en cualquier dispositivo
- 🌐 **Soporte para Acentos**: Maneja correctamente caracteres especiales del español

## 🚀 Comenzar

### Requisitos Previos

Solo necesitas un navegador web moderno. No se requieren instalaciones adicionales.

### Instalación

1. Clona o descarga este repositorio:
```bash
git clone https://github.com/tuusuario/juego-ahorcado.git
```

2. Navega al directorio del proyecto:
```bash
cd juego-ahorcado
```

3. Abre `index.html` en tu navegador favorito.

¡Eso es todo! El juego está listo para jugar.

## 📂 Estructura del Proyecto

```
juego-ahorcado/
│
├── index.html          # Estructura HTML principal
├── css/
│   └── styles.css      # Estilos y animaciones
├── js/
│   ├── game.js         # Lógica principal del juego
│   └── words.js        # Base de datos de palabras
├── README.md           # Este archivo
└── LICENSE             # Licencia MIT
```

## 🎮 Cómo Jugar

1. **Iniciar el Juego**: Haz clic en el botón "¡Comenzar Juego!" en la pantalla de bienvenida
2. **Adivinar Letras**: Usa el teclado virtual o tu teclado físico para adivinar letras
3. **Usar Pistas**: Si necesitas ayuda, haz clic en el botón "Pista" (reduce tu puntuación)
4. **Ganar**: Adivina todas las letras antes de completar el dibujo del ahorcado
5. **Nueva Partida**: Haz clic en "Nueva Partida" para jugar de nuevo

## 🎯 Sistema de Puntuación

- ✅ **Victoria**: Ganas 10 puntos por cada intento restante
- 💡 **Sin usar pista**: Bonificación de 20 puntos adicionales
- ❌ **Derrota**: Pierdes 20 puntos (mínimo 0)

## 🛠️ Personalización

### Agregar Nuevas Palabras

Edita el archivo `js/words.js` y agrega palabras al objeto `wordCategories`:

```javascript
wordCategories = {
    "TU_CATEGORIA": [
        { word: "TU PALABRA", hint: "Tu pista" },
        // Más palabras...
    ]
};
```

### Modificar Colores

Los colores principales están definidos como variables CSS en `css/styles.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    /* Más variables... */
}
```

### Ajustar Dificultad

En `js/game.js`, puedes modificar:

```javascript
this.maxAttempts = 6; // Número de intentos permitidos
```

## 🌐 Compatibilidad de Navegadores

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Características Responsivas

El juego se adapta automáticamente a diferentes tamaños de pantalla:

- 💻 **Desktop**: Experiencia completa con diseño de dos columnas
- 📱 **Tablet**: Diseño optimizado de una columna
- 📱 **Mobile**: Interfaz táctil amigable con controles adaptados

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Haz fork del proyecto
2. Crea una rama para tu característica (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Lista de Tareas Futuras

- [ ] Modo multijugador
- [ ] Tabla de clasificación global
- [ ] Más categorías de palabras
- [ ] Niveles de dificultad
- [ ] Soporte multiidioma
- [ ] Efectos de sonido
- [ ] Modo oscuro/claro

## 👨‍💻 Autor

**Jesús Martínez**

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- Fuente: [Google Fonts - Outfit](https://fonts.google.com/specimen/Outfit)
- Inspiración de diseño: Glassmorphism UI trend
- Emojis: Unicode Standard

## 📞 Soporte

Si encuentras algún bug o tienes sugerencias, por favor abre un [issue](https://github.com/tuusuario/juego-ahorcado/issues).

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!

**¡Diviértete jugando!** 🎮