import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { formatINR } from '../../utils/format';

export function WishlistPage() {
  const { items, removeFromWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  const handleMoveToCart = (productId: string) => {
    const product = items.find((p) => p.id === productId);
    if (!product) return;
    addToCart(product);
    removeFromWishlist(productId);
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Badge variant="rose">Saved Items</Badge>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033] sm:text-3xl">
              My Wishlist ({items.length})
            </h1>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-[#5B45E8] hover:underline">
            Explore More →
          </Link>
        </div>

        {items.length === 0 ? (
          <Card className="p-12 text-center max-w-xl mx-auto">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#172033]">
              Your wishlist is empty
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Save your favorite digital planners, templates, and eBooks to revisit anytime.
            </p>
            <Link to="/shop" className="mt-6 inline-block">
              <Button>Discover Products</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <Card key={product.id} className="overflow-hidden flex flex-col">
                <Link to={`/product/${product.slug}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <Badge variant="violet">{product.fileFormat}</Badge>
                    <Link to={`/product/${product.slug}`}>
                      <h3 className="mt-2 font-display text-base font-bold text-[#172033] hover:text-[#5B45E8]">
                        {product.title}
                      </h3>
                    </Link>
                    <p className="mt-1 font-display text-lg font-extrabold text-[#172033]">
                      {formatINR(product.price)}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => handleMoveToCart(product.id)}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Move to Cart
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </CustomerLayout>
  );
}
