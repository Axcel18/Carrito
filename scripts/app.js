   document.querySelectorAll('.producto button').forEach((btn) => {
        btn.addEventListener('click', function() {
            const productoDiv = this.closest('.producto');
            const nombre = productoDiv.querySelector('h2').textContent;
            const precio = productoDiv.querySelector('.precio').textContent;
            const imagen = productoDiv.querySelector('img').getAttribute('src');
            const producto = { nombre, precio, imagen };

            let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
            carrito.push(producto);
            localStorage.setItem('carrito', JSON.stringify(carrito));
            alert(nombre + ' agregado al carrito');
        });
    });