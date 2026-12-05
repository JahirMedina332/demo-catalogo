import React, { useState } from 'react';

export default function App() {
  // Tu número real de WhatsApp Business (ej. 593987654321)
  const rumiLabsWhatsapp = "593999999999";

  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [deliveryType, setDeliveryType] = useState("Envío a domicilio (Quito)");
  const [address, setAddress] = useState("");

  const categories = ["Todos", "Herramientas Eléctricas", "Construcción", "Plomería", "Pinturas"];

  const products = [
    {
      id: 1,
      name: "Taladro Percutor Inalámbrico 20V",
      category: "Herramientas Eléctricas",
      price: 89.99,
      unit: "Kit con 2 baterías",
      image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80",
      badge: "Más vendido",
    },
    {
      id: 2,
      name: "Amoladora Angular 4-1/2\" 850W",
      category: "Herramientas Eléctricas",
      price: 54.50,
      unit: "Unidad + 3 discos",
      image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80",
      badge: "Oferta",
    },
    {
      id: 3,
      name: "Cemento Gris Portland Tipo GU (50 kg)",
      category: "Construcción",
      price: 8.25,
      unit: "Saco 50 kg",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      badge: null,
    },
    {
      id: 4,
      name: "Juego de Llaves Mixtas Cromo Vanadio (14 pzs)",
      category: "Herramientas Eléctricas",
      price: 32.00,
      unit: "Estuche enrollable",
      image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=600&q=80",
      badge: null,
    },
    {
      id: 5,
      name: "Pintura Látex Satinada Lavable (Caneca 5 Gal)",
      category: "Pinturas",
      price: 68.00,
      unit: "Blanco Hueso / Marfil",
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80",
      badge: "Entrega hoy",
    },
    {
      id: 6,
      name: "Grifería Monocomando Cocina Acero Inox",
      category: "Plomería",
      price: 42.90,
      unit: "Incluye mangueras",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
      badge: null,
    },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "Todos" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
        prev
            .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
            .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleSendOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Agrega al menos un producto al pedido para probar el envío a WhatsApp.");
      return;
    }
    if (!customerName) {
      alert("Ingresa tu nombre para generar la orden.");
      return;
    }

    const itemsList = cart
        .map((item) => `• ${item.qty}x ${item.name} ($${(item.price * item.qty).toFixed(2)})`)
        .join("\n");

    const message = `Hola *Ferretería El Constructor* 🛠️, deseo realizar el siguiente pedido desde su catálogo web:

👤 *Cliente:* ${customerName}
🚚 *Entrega:* ${deliveryType}
${deliveryType.includes("domicilio") ? `📍 *Dirección:* ${address || "Por confirmar"}\n` : ""}
🛒 *Detalle del pedido:*
${itemsList}

💰 *Total Estimado:* $${totalAmount.toFixed(2)}

_(Pedido generado desde la Demo de Catálogo Express creada por Rumi Labs)_`;

    window.open(`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
      <div className="min-h-screen bg-slate-50 text-zinc-900 font-sans antialiased selection:bg-orange-600 selection:text-white">
        {/* BANNER SUPERIOR RUMI LABS */}
        <div className="bg-[#02060E] text-white text-xs py-2.5 px-4 border-b border-white/10">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
            <span className="bg-[#C50337] text-white font-bold px-2.5 py-0.5 rounded text-[11px]">
              DEMO #2 EN VIVO
            </span>
              <span className="text-zinc-300">
              Catálogo con pedidos sin comisiones creado por <strong className="text-white">Rumi Labs</strong>
            </span>
            </div>
            <a
                href={`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(
                    "Hola Rumi Labs, vi la Demo de Catálogo Express y quiero uno así para mi negocio."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff5c87] hover:underline font-semibold"
            >
              ¿Vendes productos? Pide tu catálogo aquí →
            </a>
          </div>
        </div>

        {/* NAVBAR COMERCIAL */}
        <header className="bg-zinc-900 text-white sticky top-0 z-40 shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                EC
              </div>
              <div>
              <span className="font-extrabold text-lg tracking-tight block leading-none">
                EL <span className="text-orange-500">CONSTRUCTOR</span>
              </span>
                <span className="text-[10px] text-zinc-400 font-semibold tracking-widest uppercase">
                Ferretería & Acabados • Quito
              </span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6 text-xs text-zinc-300">
              <span>🚚 Entregas el mismo día en Quito</span>
              <span>💳 Efectivo, Transferencia y Tarjetas</span>
            </div>

            <a
                href="#carrito"
                className="bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg shadow-orange-600/20"
            >
              <span>🛒 Pedido</span>
              <span className="bg-zinc-900 text-orange-400 px-2 py-0.5 rounded-full text-xs">
              {totalItems}
            </span>
            </a>
          </div>
        </header>

        {/* HERO COMPACTO ORIENTADO A COMPRA RÁPIDA */}
        <section className="bg-zinc-900 text-white border-t border-zinc-800">
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
            <span className="inline-block bg-orange-600/20 border border-orange-500/40 text-orange-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
              ⚡ Catálogo Mayorista y Minorista 24/7
            </span>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                Arma tu pedido online y recíbelo en obra o domicilio{" "}
                <span className="text-orange-500">hoy mismo</span>
              </h1>
              <p className="mt-4 text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed">
                Selecciona tus materiales o herramientas, revisa el total al instante y envía tu orden directa a nuestro WhatsApp de despachos sin intermediarios.
              </p>
            </div>

            <div className="lg:col-span-5 bg-zinc-800/80 border border-zinc-700 p-6 rounded-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                ¿Cómo funciona tu pedido?
              </p>
              <div className="text-xs text-zinc-300 space-y-2.5">
                <p><strong>1. Filtra y agrega:</strong> Elige los productos y cantidades que necesitas.</p>
                <p><strong>2. Revisa tu total:</strong> Calcula tu presupuesto exacto sin esperar cotización.</p>
                <p><strong>3. Envía por WhatsApp:</strong> Confirmamos stock y despachamos tu pedido.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTENIDO PRINCIPAL: CATÁLOGO (IZQUIERDA) + CARRITO FIJO (DERECHA) */}
        <main className="max-w-6xl mx-auto px-4 py-12">
          {/* BARRA DE BÚSQUEDA Y FILTROS */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                  <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                          selectedCategory === cat
                              ? "bg-zinc-900 text-white"
                              : "bg-slate-100 text-zinc-600 hover:bg-slate-200"
                      }`}
                  >
                    {cat}
                  </button>
              ))}
            </div>

            <div className="w-full md:w-72">
              <input
                  type="text"
                  placeholder="🔍 Buscar taladro, cemento, pintura..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* GRILLA DE PRODUCTOS (8 COLUMNAS) */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
              {filteredProducts.map((prod) => (
                  <div
                      key={prod.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-500 transition flex flex-col justify-between shadow-xs group"
                  >
                    <div>
                      <div className="h-44 overflow-hidden relative bg-slate-100">
                        <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        {prod.badge && (
                            <span className="absolute top-3 left-3 bg-orange-600 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg shadow-sm">
                        {prod.badge}
                      </span>
                        )}
                        <span className="absolute bottom-3 right-3 bg-zinc-900/90 text-white text-sm font-extrabold px-3 py-1 rounded-xl">
                      ${prod.price.toFixed(2)}
                    </span>
                      </div>

                      <div className="p-4">
                    <span className="text-[11px] font-semibold text-orange-600 uppercase">
                      {prod.category}
                    </span>
                        <h3 className="font-bold text-zinc-900 text-base mt-0.5 leading-snug">
                          {prod.name}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-1">{prod.unit}</p>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <button
                          type="button"
                          onClick={() => addToCart(prod)}
                          className="w-full bg-zinc-900 hover:bg-orange-600 text-white text-xs font-bold py-3 rounded-xl transition flex items-center justify-center gap-2"
                      >
                        <span>+ Agregar al pedido</span>
                      </button>
                    </div>
                  </div>
              ))}
            </div>

            {/* PANEL DE CARRITO Y ENVÍO A WHATSAPP (4 COLUMNAS) */}
            <aside
                id="carrito"
                className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden sticky top-24"
            >
              <div className="bg-zinc-900 text-white p-5 flex items-center justify-between">
                <div>
                  <h2 className="font-extrabold text-base">Tu Orden de Compra</h2>
                  <p className="text-xs text-zinc-400">Sin comisiones ni registros</p>
                </div>
                <span className="bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {totalItems} {totalItems === 1 ? "ítem" : "ítems"}
              </span>
              </div>

              <div className="p-5">
                {cart.length === 0 ? (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl">
                      <p className="text-sm font-bold text-zinc-700">Tu carrito está vacío</p>
                      <p className="text-xs text-zinc-400 mt-1 px-4">
                        Agrega productos del catálogo para calcular el total y probar el envío a WhatsApp.
                      </p>
                    </div>
                ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {cart.map((item) => (
                          <div
                              key={item.id}
                              className="flex items-center justify-between gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-zinc-900 truncate">{item.name}</p>
                              <p className="text-[11px] text-zinc-500">
                                ${(item.price * item.qty).toFixed(2)}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100"
                              >
                                −
                              </button>
                              <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                              <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100"
                              >
                                +
                              </button>
                            </div>
                          </div>
                      ))}
                    </div>
                )}

                {/* TOTAL Y FORMULARIO RÁPIDO */}
                <form onSubmit={handleSendOrder} className="mt-5 pt-4 border-t border-slate-200 space-y-3.5">
                  <div className="flex items-center justify-between text-base font-extrabold text-zinc-900">
                    <span>Total Estimado:</span>
                    <span className="text-orange-600 text-xl">${totalAmount.toFixed(2)}</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase mb-1">
                      Tu Nombre o Empresa
                    </label>
                    <input
                        type="text"
                        placeholder="Ej. Constructora Andes / Juan Pérez"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase mb-1">
                      Modalidad de Entrega
                    </label>
                    <select
                        value={deliveryType}
                        onChange={(e) => setDeliveryType(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white focus:outline-none focus:border-orange-600"
                    >
                      <option>Envío a domicilio (Quito)</option>
                      <option>Retiro en local (Av. 10 de Agosto)</option>
                    </select>
                  </div>

                  {deliveryType.includes("domicilio") && (
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-700 uppercase mb-1">
                          Sector / Dirección
                        </label>
                        <input
                            type="text"
                            placeholder="Ej. Sector Ponceano, calle principal..."
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs focus:outline-none focus:border-orange-600"
                        />
                      </div>
                  )}

                  <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-emerald-600/20 text-xs sm:text-sm"
                  >
                    Enviar Pedido por WhatsApp →
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </main>

        {/* FOOTER */}
        <footer className="bg-zinc-900 text-zinc-400 py-10 px-4 text-center text-xs mt-12">
          <p className="text-white font-semibold text-sm">
            Ferretería El Constructor — Materiales y Herramientas
          </p>
          <p className="mt-1">Av. 10 de Agosto y Av. El Inca • Quito, Ecuador</p>
          <div className="mt-6 pt-6 border-t border-zinc-800 text-zinc-500">
            Catálogo demostrativo desarrollado por{" "}
            <a
                href={`https://wa.me/${rumiLabsWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff5c87] font-semibold hover:underline"
            >
              Rumi Labs
            </a>
          </div>
        </footer>
      </div>
  );
}