import React from 'react';
import { UserState } from '../types';
import { Wallet, Bell, User, Menu, Grid } from 'lucide-react';

interface HeaderProps {
  userState: UserState;
}

const Header: React.FC<HeaderProps> = ({ userState }) => {
  return (
    <header className="flex items-center justify-between px-4 h-[60px] bg-[#093687] text-white shadow-md z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
             <span className="text-[#093687] font-bold text-lg leading-none">U</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight italic">UPBIT<span className="opacity-70 text-sm not-italic ml-1 font-normal">Clone</span></h1>
        </div>
        <nav className="hidden md:flex gap-6 text-[15px] font-bold text-gray-300">
          <a href="#" className="text-white hover:text-white transition-colors">거래소</a>
          <a href="#" className="hover:text-white transition-colors">입출금</a>
          <a href="#" className="hover:text-white transition-colors">투자내역</a>
          <a href="#" className="hover:text-white transition-colors">코인트렌드</a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
             고객센터
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="hidden lg:flex flex-col items-end mr-2">
          <div className="flex items-center gap-2 text-gray-300">
             <span>보유 KRW</span>
             <span className="font-bold text-white text-base">{Math.floor(userState.balance).toLocaleString()} <span className="text-xs font-normal">KRW</span></span>
          </div>
        </div>
        
        <button className="p-2 text-gray-300 hover:text-white rounded transition-colors">
          <Grid size={20} />
        </button>
        <button className="p-2 text-gray-300 hover:text-white rounded transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>
        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-white/20 rounded hover:bg-white/10 transition-colors">
          <User size={16} />
          <span>마이페이지</span>
        </button>
        <button className="md:hidden p-2 text-white">
            <Menu size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;