import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../lib/AppContext';
import { useCartStore } from '../store/useCartStore';

export default function Navbar() {
  const { isLoggedIn, language, toggleLanguage, t } = useAppContext();

  type NavLinkType = {
    id: number;
    links: string;
    slug: string;
    active?: boolean;
    highlight?: boolean;
  };

  const NavLinks: NavLinkType[] = [
    // { id: 1, links: "Women", active: true, slug: "women" },

  ];

  const sublinks: NavLinkType[] = [
    { id: 1, links: t("All Collection", "كل المجموعات"), slug: "" },
    { id: 2, links: t("Modern Pret", "ملابس جاهزة عصرية"), slug: "modern-pret" },
    { id: 3, links: t("Eid Luxe", "عيد لوكس"), slug: "eid-luxe" },
    { id: 4, links: t("Floral Collection", "مجموعة الزهور"), slug: "floral-collection" }
  ];

  const cartItems = useCartStore(state => state.items.reduce((total, item) => total + item.quantity, 0));
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white border-b border-outline sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto font-sans">
        {/* Top Strip */}
        <div className="flex justify-between items-center px-4 md:px-8 py-4">
          <Link to="/" className="text-3xl font-black tracking-tighter text-black uppercase outline-none">
            RYVA
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {NavLinks.map((link) => (
              <Link
                key={link.id}
                className={`text-sm uppercase ${link.active ? 'font-bold border-b-2 border-black pb-1' : 'font-semibold text-zinc-600 hover:text-black'}`}
                to={`/collection/${link.slug}`}
              >
                {link.links}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button className="material-symbols-outlined hover:text-zinc-600 transition-colors">search</button>
            <button
              onClick={() => navigate(isLoggedIn ? '/profile' : '/login')}
              className="material-symbols-outlined hover:text-zinc-600 transition-colors"
            >
              person
            </button>
            <div className="relative">
              <button
                onClick={() => navigate('/cart')}
                className="material-symbols-outlined hover:text-zinc-600 transition-colors"
              >
                shopping_bag
              </button>
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cartItems}
                </span>
              )}
            </div>
            <button
              onClick={toggleLanguage}
              className="group flex items-center gap-1.5 hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">language</span>
              <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">
                {language === 'en' ? 'العربية' : 'English'}
              </span>
            </button>
          </div>
        </div>

        {/* Sub Nav */}
        <div className="flex gap-6 px-4 md:px-8 py-2 overflow-x-auto text-[13px] whitespace-nowrap scrollbar-hide">
          {sublinks.map((link) => (
            <Link
              key={link.id}
              className={link.highlight ? 'text-red-600 font-bold' : 'text-zinc-500 hover:text-black'}
              to={link.slug ? `/collection/${link.slug}` : '/collection'}
            >
              {link.links}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
