
const Header = () => {
  return (
    <header className="w-full h-[82px] flex items-center">
      <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between px-8">
        {/* Лого слева */}
        <div className="flex items-center gap-2">
          <img className="h-8 w-auto" src="/src/assets/icons/logo.svg" alt="Северяночка" />
        </div>

        {/* Кнопка Каталог */}
        <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all">
          <img 
            src="./src/assets/icons/burger-menu.svg" 
            alt="Каталог" 
            className="w-5 h-5" 
          />
          <span className="font-medium text-sm">Каталог</span>
        </button>

        {/* Поиск — иконка справа, исправлено */}
        <div className="flex items-center w-80 border border-gray-200 rounded-md px-2 py-2 bg-white">
          <input 
            type="search" 
            placeholder="Поиск товаров" 
            className="outline-none bg-transparent text-sm placeholder-gray-400 flex-1 ml-1"
          />
          <img src="./src/assets/icons/search.svg" alt="Поиск" className="w-5 h-5 text-gray-400 cursor-pointer hover:scale-110 transition-transform" />
        </div>
        {/* Избранное, Заказы, Корзина + подписи */}
        <div className="flex items-center gap-6 text-xs text-gray-600">
          <div className="flex flex-col items-center relative group">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <img src="./src/assets/icons/heart.svg" alt="Избранное" className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-xs text-white rounded-full flex items-center justify-center">3</span>
            </button>
            <span className="text-xs mt-1">Избранное</span>
          </div>
          
          <div className="flex flex-col items-center">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <img src="./src/assets/icons/orders.svg" alt="Заказы" className="w-5 h-5" />
            </button>
            <span className="text-xs mt-1">Заказы</span>
          </div>
          
          <div className="flex flex-col items-center relative group">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <img src="./src/assets/icons/cart.svg" alt="Корзина" className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-xs text-white rounded-full flex items-center justify-center">2</span>
            </button>
            <span className="text-xs mt-1">Корзина</span>
          </div>
        </div>

        {/* Профиль */}
        <div className="flex items-center gap-2 px-4 py-2  rounded-md">
          <img src="./src/assets/icons/profile.svg" alt="Профиль" className="w-6 h-6 rounded-full" />
          <span className="text-sm font-medium text-gray-800">Алексей</span>
          <img src="./src/assets/icons/arrow-down.svg" alt="Выпадающее меню" className="w-4 h-4 ml-1" />
        </div>
      </div>
    </header>
  );
};

export default Header;