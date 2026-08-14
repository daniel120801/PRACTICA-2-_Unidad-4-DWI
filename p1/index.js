
        // Catálogo de 15 productos con nombres inspirados en la literatura
        const products = [
            { id: 1, es: "Espresso 'Punto y Aparte'", en: "Espresso 'Full Stop'", descEs: "Intenso y directo, el inicio de todo.", descEn: "Intense and direct, the beginning of everything.", price: "$40.00" },
            { id: 2, es: "Americano 'El Prólogo'", en: "Americano 'The Prologue'", descEs: "Extracción clásica para leer sin prisa.", descEn: "Classic extraction for unhurried reading.", price: "$45.00" },
            { id: 3, es: "Cold Brew 'Tinta Negra'", en: "Cold Brew 'Black Ink'", descEs: "Macerado 24 horas, oscuro y profundo.", descEn: "Steeped 24 hours, dark and deep.", price: "$75.00" },
            { id: 4, es: "Latte 'Verso Blanco'", en: "Latte 'Blank Verse'", descEs: "Suave mezcla de espresso y leche cremosa.", descEn: "Smooth blend of espresso and creamy milk.", price: "$65.00" },
            { id: 5, es: "Capuchino 'El Clásico'", en: "Cappuccino 'The Classic'", descEs: "Una obra maestra de tres partes iguales.", descEn: "A masterpiece of three equal parts.", price: "$60.00" },
            { id: 6, es: "Mocha 'Tragedia Dulce'", en: "Mocha 'Sweet Tragedy'", descEs: "Contraste de cacao amargo y espresso.", descEn: "Contrast of bitter cocoa and espresso.", price: "$70.00" },
            { id: 7, es: "Frappé 'Suspenso'", en: "Frappe 'Suspense'", descEs: "Helado, dulce y con un final inesperado.", descEn: "Iced, sweet, with an unexpected ending.", price: "$85.00" },
            { id: 8, es: "Macchiato 'El Epílogo'", en: "Macchiato 'The Epilogue'", descEs: "Cortado perfecto para cerrar la tarde.", descEn: "Perfect cortado to close the afternoon.", price: "$55.00" },
            { id: 9, es: "Infusión 'Poesía'", en: "Infusion 'Poetry'", descEs: "Té de frutos rojos con notas florales.", descEn: "Red berry tea with floral notes.", price: "$60.00" },
            { id: 10, es: "Té Chai 'Fábula'", en: "Chai Tea 'Fable'", descEs: "Especias milenarias en leche caliente.", descEn: "Ancient spices in hot milk.", price: "$75.00" },
            { id: 11, es: "Croissant 'Pergamino'", en: "Croissant 'Parchment'", descEs: "Hojaldre crujiente horneado al día.", descEn: "Crispy puff pastry baked daily.", price: "$45.00" },
            { id: 12, es: "Panini 'Edición Especial'", en: "Panini 'Special Edition'", descEs: "Chapata rústica, jamón serrano y queso.", descEn: "Rustic ciabatta, serrano ham, and cheese.", price: "$120.00" },
            { id: 13, es: "Tarta 'Soneto'", en: "Tart 'Sonnet'", descEs: "Armonía de crema pastelera y moras.", descEn: "Harmony of pastry cream and blackberries.", price: "$80.00" },
            { id: 14, es: "Galleta 'Fragmento'", en: "Cookie 'Fragment'", descEs: "Crujiente de mantequilla con chispas.", descEn: "Crispy butter with chocolate chips.", price: "$30.00" },
            { id: 15, es: "Brownie 'Tomo Oscuro'", en: "Brownie 'Dark Tome'", descEs: "Denso, oscuro y lleno de chocolate.", descEn: "Dense, dark, and full of chocolate.", price: "$55.00" }
        ];

        let currentLang = 'es';

        function renderProducts() {
            const container = document.getElementById('product-container');
            container.innerHTML = '';
            products.forEach(p => {
                container.innerHTML += `
                    <div class="card">
                        <img src="images/Producto${p.id}.png" alt="Producto">
                        <div class="card-content">
                            <h3 class="product-title" data-es="${p.es}" data-en="${p.en}">${currentLang === 'es' ? p.es : p.en}</h3>
                            <p class="product-desc" data-es="${p.descEs}" data-en="${p.descEn}">${currentLang === 'es' ? p.descEs : p.descEn}</p>
                            <p class="price">${p.price}</p>
                        </div>
                    </div>
                `;
            });
        }

        function toggleLanguage() {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            document.getElementById('btn-lang').innerText = currentLang === 'es' ? 'EN' : 'ES';
            
            document.querySelectorAll('[data-es]').forEach(el => {
                el.innerText = el.getAttribute(`data-${currentLang}`);
            });
            renderProducts();
        }

        function toggleTheme() {
            const body = document.body;
            const btn = document.getElementById('btn-theme');
            if (body.getAttribute('data-theme') === 'light') {
                body.removeAttribute('data-theme');
                btn.innerText = currentLang === 'es' ? 'Modo Claro' : 'Light Mode';
            } else {
                body.setAttribute('data-theme', 'light');
                btn.innerText = currentLang === 'es' ? 'Modo Oscuro' : 'Dark Mode';
            }
        }

        renderProducts();
  