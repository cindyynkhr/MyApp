import TampilanProduk from "../../views/product";
import { ProductType } from "../../types/product.type";
import { retrieveProducts } from "../../utils/db/servicefirebase";

const ProdukPage = (props: { products: ProductType[] }) => {
    const { products } = props;
    return (
        <div>
            <TampilanProduk products={products} />
        </div>
    );
};
export default ProdukPage;

export async function getServerSideProps({ params }: { params: { produk: string } }) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${params?.produk}`);
        if (!res.ok) throw new Error("API error");
        const response = await res.json();
        return {
            props: {
                products: response.data,
            }
        };
    } catch (error) {
        // Fallback ke Firestore jika API error
        console.log("Using Firestore fallback:", error);
        const products = await retrieveProducts("products");
        return {
            props: {
                products
            }
        };
    }
}