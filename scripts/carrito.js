document.addEventListener('DOMContentLoaded', function() {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const tbody = document.getElementById('carrito-lista');
    const totalDiv = document.getElementById('total');

    function renderCarrito() {
        tbody.innerHTML = '';
        let total = 0;
        if (carrito.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">El carrito está vacío.</td></tr>';
            totalDiv.textContent = '';
            return;
        }
        carrito.forEach((producto, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><img src="${producto.imagen}" alt="${producto.nombre}" style="width:60px;height:40px;object-fit:cover;"></td>
                <td>${producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>
                    <button class="menos" data-idx="${idx}" style="width:2em;">-</button>
                    <span style="margin:0 0.5em;">${producto.cantidad || 1}</span>
                    <button class="mas" data-idx="${idx}" style="width:2em;">+</button>
                </td>
                <td><button class="eliminar" data-idx="${idx}" style="color:#fff;background:#e53935;border:none;padding:0.3em 1em;border-radius:4px;cursor:pointer;">Eliminar</button></td>
            `;
            tbody.appendChild(tr);
            const precioNum = parseFloat(producto.precio.replace(/[^\d.]/g, ''));
            total += (isNaN(precioNum) ? 0 : precioNum) * (producto.cantidad || 1);
        });
        totalDiv.textContent = 'Total: $' + total.toFixed(2);
    }

    carrito = carrito.map(p => ({...p, cantidad: p.cantidad || 1}));
    localStorage.setItem('carrito', JSON.stringify(carrito));
    renderCarrito();

    tbody.addEventListener('click', function(e) {
        if (e.target.classList.contains('mas')) {
            const idx = e.target.getAttribute('data-idx');
            carrito[idx].cantidad++;
            localStorage.setItem('carrito', JSON.stringify(carrito));
            renderCarrito();
        } else if (e.target.classList.contains('menos')) {
            const idx = e.target.getAttribute('data-idx');
            if (carrito[idx].cantidad > 1) {
                carrito[idx].cantidad--;
                localStorage.setItem('carrito', JSON.stringify(carrito));
                renderCarrito();
            }
        } else if (e.target.classList.contains('eliminar')) {
            const idx = e.target.getAttribute('data-idx');
            carrito.splice(idx, 1);
            localStorage.setItem('carrito', JSON.stringify(carrito));
            renderCarrito();
        }
    });

    document.getElementById('btn-pagar').onclick = function() {
        alert('¡Gracias por su compra!');
        localStorage.removeItem('carrito');
        location.reload();
    };
});
