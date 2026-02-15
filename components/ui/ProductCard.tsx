type ProductCardProps = {
  image: string;
  productName: string;
  price: number;
};

export function ProductCard({ image, productName, price }: ProductCardProps) {
  return (
    <div className="flex flex-col min-w-[250px] max-w-[250px]">
      <img src={image} alt={productName} className="size-full rounded-md object-cover object-center mb-4" />
      <h1 className="text-lg font-bold text-neutral-900 dark:text-white">{productName}</h1>
      <p className="text-sm">${price} USD</p>
    </div>
  );
}
