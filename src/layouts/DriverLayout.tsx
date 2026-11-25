import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { BrandMark } from '../components/common/BrandMark';
import { useDriverAuth } from '../context/DriverAuthContext';

export function DriverLayout() {
  const { isAuthenticated, driver, logout } = useDriverAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await logout();
    navigate('/driver/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F2F4] text-[#252B33]">
      <header className="sticky top-0 z-30 h-14 bg-[#142B45] text-[#FAFAF8] border-b border-[#0E1F33]">
        <div className="max-w-3xl mx-auto px-4 h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={isAuthenticated ? '/driver/track-pay' : '/driver/login'}
              className="focus-visible:outline-2 focus-visible:outline-[#E87932] rounded-sm shrink-0"
              aria-label="RABEE Driver Portal"
            >
              <BrandMark variant="light" className="text-base" />
            </Link>
            <span className="text-[#FAFAF8]/35 select-none" aria-hidden="true">
              /
            </span>
            <span className="text-xs font-medium text-[#FAFAF8]/85 truncate">
              Driver Portal
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <>
                <span className="hidden sm:inline text-xs text-[#FAFAF8]/75 truncate max-w-[180px]">
                  {driver?.identifier}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-medium text-[#FAFAF8] hover:bg-[#FAFAF8]/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E87932]"
                >
                  <LogOut className="w-3.5 h-3.5 text-[#E87932]" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-medium text-[#FAFAF8]/85 hover:text-[#FAFAF8] hover:bg-[#FAFAF8]/10 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E87932]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Public Site</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
