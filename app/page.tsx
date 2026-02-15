import { ProductCard } from "@/components/ui/ProductCard";

export default function Home() {
  return (
    <div className="flex min-h-screen justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-7xl flex-col py-32 px-6 bg-white dark:bg-black">

        <section>
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-6 py-20 md:flex-row">
            <div className="text-center md:text-left max-w-xl">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                Bienvenido a <span className="text-blue-600">Kickstore</span>
              </h1>

              <h2 className="mt-4 text-lg md:text-xl text-neutral-700 dark:text-neutral-300">
                Tu tienda de tenis deportivos en línea con los mejores precios y ofertas
              </h2>

              <a href="#products">
                <button
                  className="mt-8 inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:scale-105 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
                  aria-label="Explorar productos"
                >
                  Explorar ahora
                </button>
              </a>
            </div>

            <div className="relative max-w-md hidden md:block">
              <img
                src="https://static.nike.com/a/images/w_1280,q_auto,f_auto/upqurdn4sv63xhb0irxk/air-jordan-4-white-bright-crimson-black-release-date.jpg"
                alt="Air Jordan 4 en colores blanco, rojo y negro"
                className="size-full object-cover shadow-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="products" className="mt-20">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Nuestros productos
            </h1>
            <h2 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
              Solo unos productos seleccionados para ti
            </h2>
          </div>

          <h3 className="mt-6 text-lg font-medium text-neutral-600 dark:text-neutral-400">
            Popular
          </h3>

          <div className="mt-8 flex gap-8 overflow-x-auto pb-4">
            <ProductCard 
              productName="Producto 1"
              image="https://zapateriasdemexico.com/cdn/shop/files/125051-CF-03_c9fe994a-8901-4ad9-9668-da05ab6f9849.jpg?v=1749144073"
              price={10}
            />

            <ProductCard 
              productName="Producto 2"
              image="https://i5.walmartimages.com/asr/4bf99d8c-9b80-4245-9768-0d8c5349acd9.3f5a3ae8db2815ffc9f9b2d66c6346cb.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF"
              price={20}
            />

            <ProductCard
              productName="Producto 3"
              image="https://i5.walmartimages.com/seo/Fashion-Running-Sneaker-for-Men-Shoes-Casual-Shoes-Leather-Sport-Shoes-Breathable-Comfortable-Walking-Shoes-Black-US11_8e9d44bb-b19b-42e9-bca1-979205c0779e.6fc41a815c10699375294302df46565a.jpeg"
              price={30}
            />

            <ProductCard 
              productName="Producto 4"
              image="https://sakers.com.mx/cdn/shop/files/SK004_NAVY_7.jpg?v=1720478949"
              price={10}
            />

            <ProductCard 
              productName="Producto 5"
              image="https://lamarinamx.vtexassets.com/arquivos/ids/1371375-800-auto?v=638894878636470000&width=800&height=auto&aspect=true"
              price={20}
            />

            <ProductCard
              productName="Producto 6"
              image="https://images.puma.com/image/upload/f_auto,q_auto,w_600,b_rgb:FAFAFA/global/392319/01/fnd/MEX/fmt/png"
              price={30}
            />
          </div>
        </section>

      </main>
    </div>
    
  );
}
