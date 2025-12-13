export default function ProductList({ products }) {

    if (!products || products.length === 0) {
        return(
            <div className="bg-gray-100 rounded-lg shadow-md -p6">
                <h2>No Products Available</h2>
            </div>
        )
    }

  return (
    <div className="bg-gray-100 rounded-lg shadow-md -p6">
        <table className="min-w-full">
            <thead className="bg-gray-200">
                <tr>
                    <th scope="col" className="px-6 py-3 font-medium">ID</th>
                    <th scope="col" className="px-6 py-3 font-medium">Name</th>
                    <th scope="col" className="px-6 py-3 font-medium">Price</th>
                </tr>
            </thead>
            <tbody className="bg-white">
                {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap" >{product.id}</th>
                        <td className="px-6 py-4">{product.name}</td>
                        <td className="px-6 py-4">{product.price}</td>
                    </tr>
                ))}
            </tbody>
        </table> 
    </div>
  );
}