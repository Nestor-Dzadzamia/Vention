import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';

    useEffect(() => {
        fetch(`http://localhost:5095/api/products?page=${page}&limit=${limit}&search=${search}`)
            .then(res => res.json())
            .then(data => {
                setProducts(data.data);
                setTotalPages(data.totalPages)
            })
    }, [page, limit, search]);

    return (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h1 className="flex font-bold text-2xl justify-center mb-5">Search</h1>

            <input 
                type="text" 
                placeholder="Search products..."
                value={search}
                onChange={e => setSearchParams({ page: '1', limit: limit.toString() ,search: e.target.value })}
                className="w-full border rounded px-4 py-2 mb-6"  
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(prod => <ProductCard key={prod.id} product={prod} />)}
            </div>

            <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
                    <button 
                        key={pg}
                        onClick={() => {
                            setSearchParams({ page: pg.toString(), limit: limit.toString() , search});
                            window.scrollTo(0,0);
                        }}    
                        className={`px-4 py-2 rounded ${pg === page ? 'bg-orange-700 text-white border-2 border-orange-950 hover:bg-amber-600 cursor-pointer' : 'bg-white text-gray-700 border-2 hover:bg-gray-500 cursor-pointer'}`}
                    >
                        {pg}
                    </button>
                ))}
            </div>
        </div>
    )
}