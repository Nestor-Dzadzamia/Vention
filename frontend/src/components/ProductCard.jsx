
export default function ProductCard({ product }) {
    return (
        <div className="bg-white rounded-lg shadow p-4 transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-lg cursor-pointer">
            {product.imagePath && (
                <img 
                    src={`http://localhost:5095${product.imagePath}`} 
                    alt={product.title} 
                    className="w-full h-48 object-cover rounded mb-3"
                />
            )}

            <h2 className="text-lg font-semibold text-orange-400">{product.title}</h2>
            <p className="text-orange-700 text-sm mt-1">{product.description}</p>
            <p className="text-xs text-black mt-2">{new Date(product.createdAt).toLocaleDateString()}</p>
        </div>
    )
}