import React from 'react';
import { Card, CardContent } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Badge } from '../../../ui/badge';
import { Star, ShoppingCart, Heart, Eye, Zap, Pill } from 'lucide-react';
import { useCartStore } from './cartStore';
import { Link } from "react-router-dom";

const ProductGrid = () => {
  const { addToCart, addToWatchlist, removeFromWatchlist, isInWatchlist } = useCartStore();

  const products = [
      {
      id: 1,
      name: "Paracetamol 500mg",
      brand: "Crocin",
      price: 25,
      originalPrice: 30,
      discount: 17,
      inStock: true,
      prescription: false,
      image:
        "https://www.biofieldpharma.com/wp-content/uploads/2023/06/BIOFIELD-PYREGEM-TAB-1-scaled.jpg",
      rating: 4.7,
      reviews: 245,
    },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    brand: "Amoxil",
    price: 120,
    originalPrice: 150,
    discount: 20,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.7b_OgiPsC45t3IOt3woGvQHaFP%3Fpid%3DApi&f=1&ipt=7771ad7ddd2d7670a063039d5f22156b2502d63150ccbcad4c2ed667b32dbdef&ipo=images",
    rating: 4.5,
    reviews: 189
  },
  {
    id: 3,
    name: "Aspirin 75mg",
    brand: "Disprin",
    price: 15,
    originalPrice: 20,
    discount: 25,
    inStock: true,
    prescription: false,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.3Ne9dZgdy0Dr-1ZT7ntVjwHaHa%3Fpid%3DApi&f=1&ipt=99c66a99d8cd6ba95fd93a60eb5d9d696b5126aabf318a6b05e1dc80f058e4cb&ipo=images",
    rating: 4.6,
    reviews: 156
  },
  {
    id: 4,
    name: "Ibuprofen 400mg",
    brand: "Brufen",
    price: 45,
    originalPrice: 55,
    discount: 18,
    inStock: true,
    prescription: false,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.C5R1dWEaPm1LCAViVDsSZwHaHa%3Fpid%3DApi&f=1&ipt=d720dfd617e707240c2820ebaf7856d15c277c38abcff0658408216cc3bab7ec&ipo=images",
    rating: 4.8,
    reviews: 312
  },
  {
    id: 5,
    name: "Cetirizine 10mg",
    brand: "Zyrtec",
    price: 35,
    originalPrice: 45,
    discount: 22,
    inStock: true,
    prescription: false,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.qZ49zXNHh_6cigMWO7FHHQHaHa%3Fpid%3DApi&f=1&ipt=be25ca480c2312a68ce27048b2bd87cbe3cd7d17f6923dc8eadaefb7c501be59&ipo=images",
    rating: 4.4,
    reviews: 198
  },
  {
    id: 6,
    name: "Omeprazole 20mg",
    brand: "Prilosec",
    price: 85,
    originalPrice: 100,
    discount: 15,
    inStock: false,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.NnajCAnUCOAR2ZBO1Tl07AHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=13fd41620505c45c7648aaa3f4fc4a553422213cdacc7a4a2a773696f7b1d6df&ipo=images",
    rating: 4.3,
    reviews: 87
  },
  {
    id: 7,
    name: "Metformin 500mg",
    brand: "Glucophage",
    price: 65,
    originalPrice: 75,
    discount: 13,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.SKrhTko_CQmKBF04n4QsDAHaGj%3Fpid%3DApi&f=1&ipt=138605e942d71f459fc6a55fb90656b2f3a6fc9e7c8e4e907fe0bff5695f583f&ipo=images",
    rating: 4.5,
    reviews: 134
  },
  {
    id: 8,
    name: "Vitamin D3",
    brand: "Calcirol",
    price: 95,
    originalPrice: 120,
    discount: 21,
    inStock: true,
    prescription: false,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.sDrvw3NzDjwilQB7RQLxEAHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=1ab532d6060031367638916012498cadd83d88a53c4b3d1df4ae5438d314868e&ipo=images",
    rating: 4.9,
    reviews: 278
  },
  {
    id: 9,
    name: "Atorvastatin 20mg",
    brand: "Lipitor",
    price: 150,
    originalPrice: 180,
    discount: 17,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.T-IE_7WgFNGCVoDzF_bxAAHaI3%3Fr%3D0%26pid%3DApi&f=1&ipt=a2d0f472a2ad41d8853c0b2a84d0f30aef86877fde3d8ca3ee99af15fda82443&ipo=images",
    rating: 4.6,
    reviews: 167
  },
  {
    id: 10,
    name: "Levothyroxine 50mcg",
    brand: "Synthroid",
    price: 88,
    originalPrice: 110,
    discount: 20,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.S-SBfxS7zb18AOKA5MzrSwHaHa%3Fpid%3DApi&f=1&ipt=af98e12a8e0fbbda9a951728463c7fb786a0575be83ab4ec7f3fc165b52102e5&ipo=images",
    rating: 4.7,
    reviews: 203
  },
  {
    id: 11,
    name: "Losartan 50mg",
    brand: "Cozaar",
    price: 75,
    originalPrice: 90,
    discount: 17,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.yqm9ctCuRRenDADG8BwuOgHaE8%3Fpid%3DApi&f=1&ipt=823c9c079cb66ac46e3f148fbe458141d42d25392d801d3c7324cb78e957e7df&ipo=images",
    rating: 4.5,
    reviews: 145
  },
  {
    id: 12,
    name: "Metoprolol 25mg",
    brand: "Lopressor",
    price: 68,
    originalPrice: 85,
    discount: 20,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.MJ-7-ZLN_vt_i1604XwyHQHaFj%3Fr%3D0%26pid%3DApi&f=1&ipt=42248be13dacff4aa6483e693a64bf2e11a59d630bc8665c771ad17bbc3543ff&ipo=images",
    rating: 4.4,
    reviews: 129
  },
  {
    id: 13,
    name: "Amlodipine 5mg",
    brand: "Norvasc",
    price: 82,
    originalPrice: 100,
    discount: 18,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.kLDn6tNg8OWpo0CUqgMZLgHaHa%3Fpid%3DApi&f=1&ipt=932f8876ef4d98bf976eec03f8df5c0860ddd649d43d8bcf5d3100ed3244dd23&ipo=images",
    rating: 4.6,
    reviews: 178
  },
  {
    id: 14,
    name: "Sertraline 50mg",
    brand: "Zoloft",
    price: 95,
    originalPrice: 120,
    discount: 21,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.NnDU0JkWhycvUgj4q6kZYQHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=52e5ab7dc18bf697d63ea34bfdb1fee6c4d27c2398be00c3800e200c045266a6&ipo=images",
    rating: 4.3,
    reviews: 192
  },
  {
    id: 15,
    name: "Pantoprazole 40mg",
    brand: "Protonix",
    price: 105,
    originalPrice: 130,
    discount: 19,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.jzEeRRNhRrti5GIE39t4PAHaE5%3Fpid%3DApi&f=1&ipt=2ce78a5afa3be90b5617e5c4578cf97f69cb1cb2c8e8b1d96bc48f09400af27a&ipo=images",
    rating: 4.7,
    reviews: 156
  },
  {
    id: 16,
    name: "Montelukast 10mg",
    brand: "Singulair",
    price: 115,
    originalPrice: 140,
    discount: 18,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.9wvNfHR2tJzMQi7TlNsyqAHaFj%3Fpid%3DApi&f=1&ipt=37892df35da24ad637f9d94bbbafb965da5988dd0c73d35cb812c13dc2ec2fa9&ipo=images",
    rating: 4.8,
    reviews: 234
  },
  {
    id: 17,
    name: "Gabapentin 300mg",
    brand: "Neurontin",
    price: 125,
    originalPrice: 150,
    discount: 17,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP._OP94wiLfmXKcrZB4pJ7TQHaHa%3Fpid%3DApi&f=1&ipt=187aba5538560f6b8ef7cc62a5506b5e00db02708f18daf3df83531f5d0c8f71&ipo=images",
    rating: 4.5,
    reviews: 167
  },
  {
    id: 18,
    name: "Hydrochlorothiazide 25mg",
    brand: "Microzide",
    price: 55,
    originalPrice: 70,
    discount: 21,
    inStock: true,
    prescription: true,
    image: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.NAM4k0kouytNzuOeGxaxjgHaHa%3Fpid%3DApi&f=1&ipt=bc52d84080d38565e1b26c9bf660e6041a8031a18be8752a1a08b8db4606e198&ipo=images",
    rating: 4.4,
    reviews: 138
  }
];

  const handleAddToCart = (product: any) => {
    console.log("Adding to cart:", product.name);
    addToCart(product);
  };

  const handleWatchlistToggle = (product: any) => {
    if (isInWatchlist(product.id)) {
      console.log("Removing from watchlist:", product.name);
      removeFromWatchlist(product.id);
    } else {
      console.log("Adding to watchlist:", product.name);
      addToWatchlist(product);
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-full px-5 py-2 mb-4">
            <Zap className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-blue-600 font-semibold text-sm">
              Trending Products
            </span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Popular{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Medicines
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most trusted and recommended healthcare products
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white"
            >
              <div className="relative overflow-hidden">
                {/* Product Image with Link */}
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <Link to={`/product/${product.id}`}>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-full h-8 w-8 p-0"
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                  </Link>

                  <Button
                    size="sm"
                    variant="secondary"
                    className={`rounded-full h-8 w-8 p-0 ${
                      isInWatchlist(product.id)
                        ? "bg-red-100 text-red-600"
                        : ""
                    }`}
                    onClick={() => handleWatchlistToggle(product)}
                  >
                    <Heart
                      className={`h-3 w-3 ${
                        isInWatchlist(product.id) ? "fill-current" : ""
                      }`}
                    />
                  </Button>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 space-y-1">
                  {product.discount > 0 && (
                    <Badge className="bg-red-500 text-white font-medium px-2 py-0 text-xs">
                      -{product.discount}%
                    </Badge>
                  )}
                  {product.prescription && (
                    <Badge className="bg-orange-500 text-white font-medium px-2 py-0 text-xs">
                      Rx Required
                    </Badge>
                  )}
                </div>

                {/* Stock Status */}
                <div className="absolute top-3 right-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      product.inStock ? "bg-green-500" : "bg-red-500"
                    } shadow-md`}
                  ></div>
                </div>
              </div>

              <CardContent className="p-4 space-y-3">
                {/* Brand */}
                <div className="text-xs font-medium text-blue-600">
                  {product.brand}
                </div>

                {/* Product Name with Link */}
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 h-10">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-gray-700">
                    {product.rating}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <div className="text-lg font-bold text-gray-900">
                    ${product.price}
                  </div>
                  {product.originalPrice && (
                    <div className="text-sm text-gray-500 line-through">
                      ${product.originalPrice}
                    </div>
                  )}
                </div>

                {/* Stock Status */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-medium ${
                      product.inStock ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>

                  {product.inStock && (
                    <span className="text-xs text-gray-500">
                      Fast Delivery
                    </span>
                  )}
                </div>

                {/* Action Button */}
                <Button
                  className={`w-full mt-2 rounded-lg font-semibold transition-all duration-300 text-xs h-9 ${
                    product.inStock
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!product.inStock}
                  onClick={() => product.inStock && handleAddToCart(product)}
                >
                  {product.inStock ? (
                    <>
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      Add to Cart
                    </>
                  ) : (
                    "Notify When Available"
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-10">
          <Button
            size="lg"
            variant="outline"
            className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 text-sm"
          >
            Load More Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;